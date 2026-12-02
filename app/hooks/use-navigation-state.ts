import {
  appBasePath,
  appPathFromLocalRoute,
} from "@agent-native/core/client/api-path";
import { useAgentRouteState } from "@agent-native/core/client/navigation";

import { TAB_ID } from "@/lib/tab-id";

export interface NavigationState {
  view?: string;
  path?: string;
  publicPath?: string;
  threadId?: string;
}

export function useNavigationState() {
  useAgentRouteState<NavigationState>({
    browserTabId: TAB_ID,
    requestSource: TAB_ID,
    getNavigationState: ({ pathname }) => ({
      view: viewForPath(pathname),
      path: pathname,
      publicPath: appPathFromLocalRoute(pathname),
    }),
    getCommandPath: commandPathForNavigation,
  });
}

export function commandPathForNavigation(command: NavigationState): string {
  if (command?.threadId && (command.view === "chat" || command.view === "ask")) {
    return pathForCommand(command);
  }

  const fallbackPath = pathForView(command?.view);
  const path = typeof command?.path === "string" ? command.path : "";
  if (!path) return command?.threadId ? pathForCommand(command) : fallbackPath;

  const basePath = appBasePath();
  if (!basePath) return path;

  const suffixIndex = path.search(/[?#]/);
  const pathname = suffixIndex === -1 ? path : path.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : path.slice(suffixIndex);
  const publicPath =
    typeof command?.publicPath === "string" ? command.publicPath : "";
  const publicPathSuffixIndex = publicPath.search(/[?#]/);
  const declaredPublicPath =
    publicPathSuffixIndex === -1
      ? publicPath
      : publicPath.slice(0, publicPathSuffixIndex);
  const publicViewPath = appPathFromLocalRoute(pathForView(command?.view));

  if (
    declaredPublicPath &&
    matchesPathPrefix(declaredPublicPath, basePath)
  ) {
    return `${declaredPublicPath.slice(basePath.length) || "/"}${suffix}`;
  }

  if (
    !command?.view &&
    declaredPublicPath &&
    matchesPathPrefix(declaredPublicPath, basePath)
  ) {
    return `${declaredPublicPath.slice(basePath.length) || "/"}${suffix}`;
  }

  if (
    matchesPathPrefix(pathname, basePath) &&
    (matchesPathPrefix(pathname, `${basePath}/chat`) ||
      matchesPathPrefix(pathname, publicViewPath) ||
      (declaredPublicPath && declaredPublicPath === pathname))
  ) {
    return `${pathname.slice(basePath.length) || "/"}${suffix}`;
  }
  if (
    command?.view &&
    command.view !== "chat" &&
    matchesPathPrefix(pathname, basePath)
  ) {
    return `${pathname.slice(basePath.length) || "/"}${suffix}`;
  }
  return path;
}

export function pathForCommand(command: NavigationState): string {
  if (command?.view === "home") {
    return "/home";
  }
  if (command?.view === "chat" || command?.view === "ask") {
    return command.threadId
      ? `/chat/${encodeURIComponent(command.threadId)}`
      : "/chat";
  }
  return pathForView(command?.view);
}

export function navigationStateForPath(pathname: string): NavigationState {
  const suffixIndex = pathname.search(/[?#]/);
  const cleanPathname =
    suffixIndex === -1 ? pathname : pathname.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : pathname.slice(suffixIndex);
  const view = viewForPath(cleanPathname);

  let threadId: string | undefined;
  const chatMatch = cleanPathname.match(/^\/chat\/([^/?#]+)(?:\/.*)?$/);
  if (view === "chat" && chatMatch?.[1]) {
    try {
      threadId = decodeURIComponent(chatMatch[1]);
    } catch {
      threadId = chatMatch[1];
    }
  }

  return {
    view,
    path: cleanPathname,
    publicPath: appPathFromLocalRoute(`${cleanPathname}${suffix}`),
    ...(threadId ? { threadId } : {}),
  };
}

function matchesPathPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function viewForPath(pathname: string): string {
  if (pathname === "/") return "home";
  if (pathname === "/home") return "home";
  if (pathname === "/chat" || pathname.startsWith("/chat/")) return "chat";
  if (pathname.startsWith("/settings")) return "settings";
  return "home";
}

function pathForView(view?: string): string {
  switch (view) {
    case "home":
      return "/";
    default:
      return "/";
  }
}
