import type { Octokit } from 'octokit';
export interface RepoDetails {
    repoId: string;
    owner: string;
    repo: string;
    url: string;
}
export interface FileContent {
    path: string;
    content: string;
    sha: string;
    size: number;
    type: 'file' | 'dir';
    hash?: string;
}
export declare function fetchRepositoryFiles(octokit: Octokit, repoDetails: RepoDetails, onFileFetched?: (file: FileContent) => Promise<void>): Promise<FileContent[]>;
export interface ChangedFile {
    path: string;
    status: 'added' | 'modified' | 'removed' | 'renamed';
    content?: string;
    sha?: string;
    size?: number;
}
export declare function fetchChangedFiles(octokit: Octokit, owner: string, repo: string, baseCommitSha: string, headCommitSha: string): Promise<{
    changedFiles: ChangedFile[];
    isFullIndex: boolean;
}>;
//# sourceMappingURL=github.d.ts.map