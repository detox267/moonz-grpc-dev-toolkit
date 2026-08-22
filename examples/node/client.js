"use strict";

const fs = require("fs");
const path = require("path");
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const localEnv =
  path.resolve(__dirname, ".env");

if (fs.existsSync(localEnv)) {
  process.loadEnvFile(localEnv);
}

const ENDPOINT =
  process.env.MOONZ_GEYSER_ENDPOINT ||
  "grpc.moonz.fun:443";

const TOKEN =
  process.env.MOONZ_GEYSER_TOKEN;

const PROGRAM_ID =
  process.env.MOONZ_PROGRAM_ID ||
  "DBc9SEQghiJUj52YPqTKk8R4CMRgagBxi2LU1yBbeMpk";

if (!TOKEN) {
  console.error(
    "MOONZ_GEYSER_TOKEN is required."
  );

  process.exit(1);
}

const protoDir =
  path.resolve(
    __dirname,
    "../../proto"
  );

const protobufRoot =
  path.dirname(
    require.resolve(
      "protobufjs/package.json"
    )
  );

const definition =
  protoLoader.loadSync(
    path.join(
      protoDir,
      "geyser.proto"
    ),
    {
      keepCase: true,
      longs: String,
      enums: String,
      defaults: false,
      oneofs: true,
      includeDirs: [
        protoDir,
        protobufRoot,
      ],
    }
  );

const loaded =
  grpc.loadPackageDefinition(
    definition
  );

const Geyser =
  loaded.geyser.Geyser;

const client =
  new Geyser(
    ENDPOINT,
    grpc.credentials.createSsl(),
    {
      "grpc.keepalive_time_ms": 60000,
      "grpc.keepalive_timeout_ms": 20000,
      "grpc.keepalive_permit_without_calls": 1,
    }
  );

function metadata() {
  const md =
    new grpc.Metadata();

  md.set(
    "x-token",
    TOKEN
  );

  return md;
}

function getVersion() {
  return new Promise(
    (resolve, reject) => {
      client.GetVersion(
        {},
        metadata(),
        (err, response) => {
          if (err) {
            reject(err);
            return;
          }

          resolve(response);
        }
      );
    }
  );
}

async function main() {
  console.log(
    `Endpoint: ${ENDPOINT}`
  );

  console.log(
    `Program: ${PROGRAM_ID}`
  );

  const version =
    await getVersion();

  console.log(
    `Server version: ${version.version}`
  );

  if (
    process.argv.includes("--check")
  ) {
    console.log(
      "Connection check: PASS"
    );

    client.close();
    return;
  }

  const stream =
    client.Subscribe(
      metadata()
    );

  stream.on(
    "data",
    update => {
      if (update?.pong) {
        console.log(
          `Pong: ${update.pong.id}`
        );
        return;
      }

      if (update?.ping) {
        console.log(
          "Server heartbeat"
        );
        return;
      }

      if (update?.transaction) {
        const tx =
          update.transaction;

        const signature =
          tx?.transaction
            ?.signature;

        console.log(
          JSON.stringify(
            {
              type: "transaction",
              slot: tx.slot,
              filters:
                update.filters || [],
              signature_base64:
                signature
                  ? Buffer
                      .from(signature)
                      .toString("base64")
                  : null,
            },
            null,
            2
          )
        );

        return;
      }

      if (update?.account) {
        const account =
          update.account;

        console.log(
          JSON.stringify(
            {
              type: "account",
              slot: account.slot,
              filters:
                update.filters || [],
              pubkey_base64:
                account?.account?.pubkey
                  ? Buffer
                      .from(
                        account.account.pubkey
                      )
                      .toString("base64")
                  : null,
              owner_base64:
                account?.account?.owner
                  ? Buffer
                      .from(
                        account.account.owner
                      )
                      .toString("base64")
                  : null,
              data_bytes:
                account?.account?.data
                  ?.length || 0,
              write_version:
                account?.account
                  ?.write_version ??
                null,
            },
            null,
            2
          )
        );
      }
    }
  );

  stream.on(
    "error",
    err => {
      if (
        err.code ===
        grpc.status.CANCELLED
      ) {
        return;
      }

      console.error(
        `gRPC error ${err.code}: ${err.message}`
      );
    }
  );

  stream.write({
    transactions: {
      moonz_transactions: {
        vote: false,
        failed: false,
        account_include: [
          PROGRAM_ID,
        ],
        account_exclude: [],
        account_required: [],
      },
    },

    accounts: {
      moonz_accounts: {
        owner: [
          PROGRAM_ID,
        ],
        account: [],
        filters: [],
      },
    },

    commitment:
      "CONFIRMED",
  });

  stream.write({
    ping: {
      id: 1,
    },
  });

  console.log(
    "Moonz subscription active."
  );

  const shutdown = () => {
    try {
      stream.cancel();
    } catch (_) {}

    try {
      client.close();
    } catch (_) {}

    process.exit(0);
  };

  process.on(
    "SIGINT",
    shutdown
  );

  process.on(
    "SIGTERM",
    shutdown
  );
}

main().catch(
  err => {
    console.error(
      err?.stack || err
    );

    client.close();

    process.exit(1);
  }
);
