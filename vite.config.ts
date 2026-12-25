import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import { appendFileSync, readFileSync } from "node:fs";
import { serverMessages } from "./src/login/i18n.server";

/** A value of a .properties file that Java's MessageFormat reads. */
const escapeValue = (text: string) =>
    text
        .replace(/'/g, "''")
        .replace(
            /[^\x20-\x7e]/g,
            unit => `\\u${unit.charCodeAt(0).toString(16).padStart(4, "0")}`
        );

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        keycloakify({
            accountThemeImplementation: "none",
            // The deployed realm references the theme as "akzhol"
            // (KC_SPI_THEME_DEFAULT=akzhol). Keep the starter name as a
            // second variant so the shipped JAR matches what production
            // already declares (both names were present in the original JAR).
            themeName: ["akzhol", "keycloakify-starter"],
            // Runs in the folder the JAR is packed from.
            postBuild: async ({ themeNames }) => {
                for (const themeName of themeNames) {
                    for (const [language, messages] of Object.entries(serverMessages)) {
                        const file = `theme/${themeName}/login/messages/messages_${language}.properties`;
                        const written = readFileSync(file, "utf8");
                        for (const [key, text] of Object.entries(messages)) {
                            if (written.includes(`\n${key}=`)) {
                                throw new Error(`${file} has ${key} already`);
                            }
                            appendFileSync(file, `${key}=${escapeValue(text)}\n`);
                        }
                    }
                }
            }
        })
    ]
});
