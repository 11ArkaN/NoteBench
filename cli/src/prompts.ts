import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

interface PromptConfig {
    generationPrompt: string;
    individualJudgePrompt: string;
    pairwiseJudgePrompt: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_PROMPTS_FILE = path.resolve(__dirname, '../prompt-config.local.json');

let cachedConfig: PromptConfig | null = null;

function getPromptsFilePath(): string {
    const configuredPath = process.env.NOTEBENCH_PROMPTS_FILE?.trim();
    if (!configuredPath) {
        return DEFAULT_PROMPTS_FILE;
    }

    return path.isAbsolute(configuredPath)
        ? configuredPath
        : path.resolve(process.cwd(), configuredPath);
}

function loadPromptConfig(): PromptConfig {
    if (cachedConfig) {
        return cachedConfig;
    }

    const promptsFilePath = getPromptsFilePath();

    if (!fs.existsSync(promptsFilePath)) {
        throw new Error(
            `Prompt config not found at ${promptsFilePath}. Copy cli/prompt-config.example.json to cli/prompt-config.local.json and keep it out of git.`
        );
    }

    const rawConfig = fs.readFileSync(promptsFilePath, 'utf8');
    const parsed = JSON.parse(rawConfig) as Partial<PromptConfig>;

    if (!parsed.generationPrompt || !parsed.individualJudgePrompt || !parsed.pairwiseJudgePrompt) {
        throw new Error(`Prompt config at ${promptsFilePath} is missing one or more required fields.`);
    }

    cachedConfig = {
        generationPrompt: parsed.generationPrompt,
        individualJudgePrompt: parsed.individualJudgePrompt,
        pairwiseJudgePrompt: parsed.pairwiseJudgePrompt
    };

    return cachedConfig;
}

export function getGenerationPrompt(): string {
    return loadPromptConfig().generationPrompt;
}

export function buildIndividualPrompt(noteContent: string, tokenCount: number): string {
    const promptTemplate = loadPromptConfig().individualJudgePrompt;

    return promptTemplate
        .replaceAll('{TOKEN_COUNT}', String(tokenCount))
        .replaceAll('{NOTE_CONTENT}', noteContent);
}

export function buildPairwisePrompt(
    modelA: string,
    contentA: string,
    modelB: string,
    contentB: string
): string {
    const promptTemplate = loadPromptConfig().pairwiseJudgePrompt;

    return promptTemplate
        .replaceAll('{MODEL_A}', modelA)
        .replaceAll('{LENGTH_A}', String(contentA.length))
        .replaceAll('{CONTENT_A}', contentA)
        .replaceAll('{MODEL_B}', modelB)
        .replaceAll('{LENGTH_B}', String(contentB.length))
        .replaceAll('{CONTENT_B}', contentB);
}
