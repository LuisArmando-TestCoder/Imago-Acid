const isFunctionInit = (node) =>
  node?.type === "ArrowFunctionExpression" || node?.type === "FunctionExpression";

const topLevelFunctions = (program) =>
  program.body.flatMap((statement) => {
    const declaration = statement.declaration ?? statement;
    if (declaration.type === "FunctionDeclaration") return [declaration];
    if (declaration.type !== "VariableDeclaration") return [];
    return declaration.declarations.filter((d) => isFunctionInit(d.init));
  });

const oneFunctionPerFile = {
  meta: {
    type: "suggestion",
    messages: {
      tooMany:
        "One function per file: move '{{name}}' into its own folder (<name>/<name>.ts + index.ts).",
    },
  },
  create: (context) => ({
    Program: (program) => {
      topLevelFunctions(program)
        .slice(1)
        .forEach((node) =>
          context.report({ node, messageId: "tooMany", data: { name: node.id?.name ?? "?" } }),
        );
    },
  }),
};

const isReexport = (statement) =>
  (statement.type === "ExportNamedDeclaration" && statement.source !== null) ||
  statement.type === "ExportAllDeclaration";

const barrelOnlyReexports = {
  meta: {
    type: "problem",
    messages: { notReexport: "index files only re-export (export { x } from './x'). Put code in its own file." },
  },
  create: (context) => ({
    Program: (program) => {
      program.body
        .filter((statement) => !isReexport(statement))
        .forEach((node) => context.report({ node, messageId: "notReexport" }));
    },
  }),
};

export default {
  rules: {
    "one-function-per-file": oneFunctionPerFile,
    "barrel-only-reexports": barrelOnlyReexports,
  },
};
