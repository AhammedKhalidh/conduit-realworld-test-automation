import { ArtifactArchiver } from '@serenity-js/core';
import { ConsoleReporter } from '@serenity-js/console-reporter';
import { SerenityBDDReporter } from '@serenity-js/serenity-bdd';

export const crew = [
  ArtifactArchiver.fromJSON({ outputDirectory: './target/site/serenity' }),
  SerenityBDDReporter.fromJSON({ specDirectory: './src/spec' }),
  ConsoleReporter.forDarkTerminals(),
];
