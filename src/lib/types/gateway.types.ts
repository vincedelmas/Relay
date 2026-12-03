import type {getGatewayState} from "@/lib/server/functions/gateway";
import type {CallToolResult} from "@modelcontextprotocol/sdk/types.js";


export type ProviderKind = "remote_mcp" | "builtin";
export type ProviderAuthType = "none" | "oauth" | "bearer";

export type GatewayLog = GatewayState["logs"][number];
export type GatewayClient = GatewayState["clients"][number];
export type GatewayBuiltIn = GatewayState["builtins"][number];
export type GatewayProvider = GatewayState["providers"][number];

type GatewayState = Awaited<ReturnType<typeof getGatewayState>>;


export interface ProviderPreset {
    label: string;
    name: string;
    slug: string;
    url?: string;
    kind: ProviderKind;
    builtinKey?: string;
    authType?: ProviderAuthType;
}


interface BuiltInToolDefinition {
    name: string;
    title: string;
    readOnly?: boolean;
    description: string;
    destructive?: boolean;
    inputSchema: Record<string, unknown>;
    outputSchema?: Record<string, unknown>;
    execute: (
        args: Record<string, unknown>,
        context: { config: Record<string, string>; signal: AbortSignal },
    ) => Promise<unknown>;
}


interface BuiltInConfigField {
    key: string;
    label: string;
    secret?: boolean;
    placeholder: string;
    envFallback?: string;
}


export interface BuiltInProviderDefinition {
    key: string;
    defaultSlug: string;
    defaultName: string;
    description: string;
    tools: BuiltInToolDefinition[];
    configFields: BuiltInConfigField[];
}


export interface RemoteProviderDescriptor {
    id: string;
    url: string;
    name: string;
    authType: ProviderAuthType;
    encryptedAuthSecret: string | null;
}


export interface UpstreamToolInfo {
    name: string;
    title?: string;
    readOnly: boolean;
    description: string;
    destructive: boolean;
    inputSchema: Record<string, unknown>;
    outputSchema?: Record<string, unknown>;
}


export interface GatewayPolicyContext {
    readOnly: boolean;
    clientId?: string | null;
    clientName?: string | null;
    allowedProviderIds: string[];
}


export interface InvokedToolResponse {
    data: unknown;
    isError: boolean;
    content: CallToolResult["content"];
    structuredContent?: Record<string, unknown>;
}


export interface McpClientAccess {
    userId: string;
    clientId: string;
    readOnly: boolean;
    clientName: string;
    allowedProviderIds: string[];
}


export interface RecordExecutionLogInput {
    durationMs: number;
    code?: string | null;
    toolCallCount: number;
    status: "ok" | "error";
    clientId?: string | null;
    kind: "call" | "execute";
    toolName?: string | null;
    clientName?: string | null;
    providerSlug?: string | null;
    errorMessage?: string | null;
}


export interface QuickJsSandboxLimits {
    cpuTimeoutMs?: number;
    maxToolCalls?: number;
    maxLogsBytes?: number;
    wallTimeoutMs?: number;
    maxResultBytes?: number;
    memoryLimitBytes?: number;
    maxStackSizeBytes?: number;
    maxToolResponseBytes?: number;
}


export interface SandboxToolDescriptor {
    name: string;
    title?: string;
    provider: string;
    readOnly: boolean;
    toolName?: string;
    description: string;
    destructive: boolean;
    inputSchema: Record<string, unknown>;
    outputSchema?: Record<string, unknown>;
}


export interface QuickJsSandboxOptions {
    code: string;
    limits?: QuickJsSandboxLimits;
    toolManifest: Record<string, string[]>;
    toolDescriptors?: SandboxToolDescriptor[];
    callTool: (providerSlug: string, jsName: string, args: Record<string, unknown>, signal: AbortSignal) => Promise<unknown>;
}


export interface QuickJsSandboxResult {
    logs: string[];
    result: unknown;
    durationMs: number;
    toolCallCount: number;
}
