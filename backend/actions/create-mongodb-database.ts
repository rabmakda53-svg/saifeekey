import {
  defineAction,
  defineActionErrors,
  noteExternalWrite,
} from "@agent-native/core/action";
import { resolveSecretDetailed } from "@agent-native/core/server";
import { MongoClient } from "mongodb";
import { z } from "zod";

const errors = defineActionErrors(
  "mongodb_credential_lookup_failed",
  "mongodb_not_connected",
  "mongodb_connection_failed",
);

export default defineAction({
  description:
    "Create the MongoDB database named in the current user's saved MongoDB URI and initialize its app_metadata collection.",
  schema: z.object({}),
  outputSchema: z.object({
    database: z.string(),
    collection: z.literal("app_metadata"),
    created: z.boolean(),
  }),
  errors,
  retrySafe: true,
  run: async () => {
    const connection = await resolveSecretDetailed("MONGODB_URI");
    if (connection.lookupFailed) {
      return errors.noWrite(
        "The saved MongoDB connection could not be read. Try again.",
        "mongodb_credential_lookup_failed",
        { statusCode: 503 },
      );
    }
    const uri = connection.value;
    if (!uri) {
      return errors.noWrite(
        "Connect MongoDB in Settings before creating its database.",
        "mongodb_not_connected",
        { statusCode: 400 },
      );
    }

    const client = new MongoClient(uri);
    try {
      try {
        await client.connect();
      } catch {
        errors.noWrite(
          "Could not connect to MongoDB. Check the URI, Atlas network access, and database-user permissions.",
          "mongodb_connection_failed",
          { statusCode: 503 },
        );
      }

      const database = client.db();
      const collectionExists = await database
        .listCollections({ name: "app_metadata" }, { nameOnly: true })
        .hasNext();

      if (collectionExists) {
        return {
          database: database.databaseName,
          collection: "app_metadata" as const,
          created: false,
        };
      }

      noteExternalWrite("mongodb");
      await database.createCollection("app_metadata");

      return {
        database: database.databaseName,
        collection: "app_metadata" as const,
        created: true,
      };
    } finally {
      await client.close();
    }
  },
});
