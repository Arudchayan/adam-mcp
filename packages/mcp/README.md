# adam-mcp

MCP server for University of Basel ADAM.

Version `0.5.0` is published; `0.5.1` is a release candidate. The CLI bundles the project's workspace code;
npm installs its declared runtime dependencies.

You need Node.js 22+ and Google Chrome. Use a supported Node.js LTS release.

```bash
npm install -g adam-mcp@0.5.0
```

Then:

```bash
adam-mcp login   # Sign in through Chrome; credentials stay in the browser
adam-mcp status  # Verify the local session
adam-mcp        # Start the stdio server through your MCP client
```

For guided setup: `adam-mcp setup --client codex --write --login`. Choose `codex`,
`cursor`, `claude-desktop`, `windsurf`, or `vscode`. Setup previews by default;
`--write` backs up and merges existing configuration, and `--login` verifies the
course listing. `adam-mcp doctor --client codex` checks prerequisites and passive
session state without launching Chrome. Restart your client and enable **adam**.

Run `adam-mcp logout` to stop the local session. `--browser` is optional.

The CLI also supports `adam-mcp download FILE_ID --output-dir DIRECTORY
--confirm`. Choose one file from
`adam_list_files` and an existing directory outside Git. This CLI-only command
streams up to 256 MiB in 120 seconds, preserves existing files and returns a local
path, source URL, size and digest. It adds no MCP tool and sends no file bytes to
the model. Destination filesystems must support hard links; HTML-shaped and empty
responses are refused. See [download details](https://github.com/Arudchayan/adam-mcp/blob/main/docs/downloads.md).

0.4.0 adds per-assignment exercise detail, read-only ADAM mail, Dashboard news,
tasks and calendar, typed sessions, groups, wikis and other ILIAS 10.12 objects,
and lab-verified read-only tutor views of course members and exercise grades.

0.5.0 adds typed reads (`adam_read_page` `detail`) of sessions, wikis, glossaries,
learning modules, data collections, booking-pool free slots, learning sequences,
mediacasts and bibliographies, read-only Private Notes (`adam_list_notes`) and
anonymous exercise peer review.

0.5.1 adds OpenCode V2 project setup (`--client opencode`), tells assistants about
the local `adam-mcp download` command, and hardens URL redaction and the
`adam://exc` resource.

Page text, file text, exercise instructions, forum posts, mail, notes and staff views
require approval for the selected object. Clients with elicitation support can
request approval; other clients use `confirm: true`. Summaries and metadata remain
read-only. Exams, submissions, mail sending, grading and other writes are unsupported. Scanned PDFs require
opening the file in ADAM; OCR is not provided.

For client configuration and the currently verified clone/setup path, see the
[project README](https://github.com/Arudchayan/adam-mcp/blob/main/README.md) and
[setup guide](https://github.com/Arudchayan/adam-mcp/blob/main/docs/setup.md).
This unofficial community server is read-only. Tool output follows your client's
model provider; it never returns file bytes. See the
[limitations and privacy notes](https://github.com/Arudchayan/adam-mcp/blob/main/README.md#limitations).

Client configuration support and walkthrough evidence are recorded in the
[compatibility matrix](https://github.com/Arudchayan/adam-mcp/blob/main/docs/client-compatibility.md).
Maintainers: see the [release guide](https://github.com/Arudchayan/adam-mcp/blob/main/docs/releasing.md).

License: GPL-3.0-or-later.

Each distributed package includes `SOURCE.md` with its exact source commit,
immutable source archive URL, and build directions. The source archive includes
the project source, lockfile, build scripts, tests and license notices.
