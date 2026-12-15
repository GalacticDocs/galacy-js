import { Logger } from "../core/Logger";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Reads discord.js's ClientEvents interface and returns JSDoc + argument strings
 * @param {string} eventName e.g., "messageCreate", "interactionCreate"
 */
async function determineEventArgs(eventName) {
    // Locate discord.js typings reliably via package.json
    const djsPkgPath = require.resolve("discord.js/package.json");
    JSON.parse(await fs.readFile(djsPkgPath, "utf-8")); // Note: make helper async
    const djsTypesPath = path.resolve(path.dirname(djsPkgPath), djsPkg.types);

    // Enable module resolution so TS can follow imports into `discord-api-types`
    const program = ts.createProgram([djsTypesPath], {
        skipLibCheck: true,
        moduleResolution: ts.ModuleResolutionKind.NodeNext,
        module: ts.ModuleKind.NodeNext,
    });

    const checker = program.getTypeChecker();
    const sourcefile = program.getSourceFile(djsTypesPath);

    let clientEventsNode = null;

    ts.forEachChild(sourceFile, (node) => {
        if (
            ts.isInterfaceDeclaration(node) &&
            node.name.text === "ClientEvents"
        ) {
            clientEventsNode = node;
        }
    });

    if (!clientEventsNode) {
        throw new Error("Could not find ClientEvents interface in discord.js");
    }

    const symbol = checker.getSymbolAtLocation(clientEventsNode.name);
    const type = checker.getDeclaredTypeOfSymbol(symbol);
    const eventProp = type.getProperty(eventName);

    if (!eventProp) {
        throw new Error(`Event "${eventName}" does not exist on ClientEvents.`);
    }

    const tupleType = checker.getTypeOfSymbolAtLocation(
        eventProp,
        clientEventsNode
    );
    const typeArgs = checker.getTypeArguments(tupleType);
    const labeledElements = tupleType.target?.labeledElementDeclarations || [];

    const jsdocLines = [];
    const argNames = [];

    typeArgs.forEach((argType, index) => {
        const paramName =
            labeledElements[index]?.name?.getText(sourceFile) || `arg${index}`;

        // Use `TypeFormatFlags.UseAliasDefinedOutsideCurrentScope` & `NoTruncation`
        // so types from discord-api-types print cleanly instead of expanding into raw objects
        const rawTypeString = checker.typeToString(
            argType,
            clientEventsNode,
            ts.TypeFormatFlags.NoTruncation
        );

        const formattedType = formatJSDocType(rawTypeString);
        jsdocLines.push(`   * @param {${formattedType}} ${paramName}`);
        argNames.push(paramName);
    });

    return {
        jsdocParams: jsdocLines.join("\n"),
        fnArgs: argNames.length ? `, ${argNames.join(", ")}` : "",
    };
}

/**
 * Prefixes discord.js / discord-api-types identifiers with import() statements for JSDoc
 */
function formatJSDocType(typeStr) {
    // Handle union types cleanly (e.g. "Message<boolean> | PartialMessage")
    return typeStr
        .split("|")
        .map((part) => {
            const trimmed = part.trim();
            // Skip primitives
            if (
                /^(string|number|boolean|void|undefined|null|any|unknown)(\[\])?$/.test(
                    trimmed
                )
            ) {
                return trimmed;
            }
            // Types starting with API* or Gateway* come from discord-api-types/v10
            if (
                /^(API|Gateway|REST|OAuth2|Snowflake|Locale|PermissionFlagsBits)/.test(
                    trimmed
                )
            ) {
                return `import('discord-api-types/v10').${trimmed}`;
            }
            // Everything else on ClientEvents comes from discord.js
            return `import('discord.js').${trimmed}`;
        })
        .join(" | ");
}

const logger = Logger("File Generator");
const [, , type, rawName] = process.argv;

const VALID_TYPES = {
    event: "src/events",
    slashcommand: "src/slash-commands",
    messagecommand: "src/message-commands",
    contextmenu: "src/context-menus",
};

async function generate() {
    if (!type || !VALID_TYPES[type]) {
        logger.fatal(
            1,
            `Invalid type. Use one of: ${Object.keys(VALID_TYPES).join(", ")}`
        );
    }

    if (!rawName) {
        logger.fatal(
            1,
            "Please provide a name (e.g., npm run generate event ready)"
        );
    }

    const templatePath = path.join(
        __dirname,
        "src/lib/cli/templates",
        `${type}.template`
    );
    const outputDir = path.join(process.cwd(), VALID_TYPES[type]);
    const outputFile = path.join(outputDir, `${rawName}.js`);

    try {
        await fs.access(outputFile);
        logger.fatal(1, `${outputFile} already exists.`);
    } catch {}

    try {
        let content = await fs.readFile(templatePath, "utf-8");
        let jsdocParams = "";
        let fnArgs = "";

        if (type === "event") {
            const sig = await determineEventArgs(rawName);
            jsdocParams = sig.jsdocParams;
            fnArgs = sig.fnArgs;
        }

        const eventEnum = rawName.charAt(0).toUpperCase() + rawName.slice(1);

        content = content
            .replaceAll("{{name}}", rawName)
            .replaceAll("{EventEnum}", eventEnum)
            .replaceAll("{{jsdocParams}}", jsdocParams)
            .replaceAll("{{fnArgs}}", fnArgs);
        
        await fs.mkdir(outputDir, { recursive: true });
        await fs.writeFile(outputFile, content, "utf-8");

        logger.info(`Created ${type}: ${VALID_TYPES[type]}/${rawName}.js`)
    } catch (err) {
        logger.fatal(1, `Failed to generate file: ${err.message}`);
    }
}

generate();