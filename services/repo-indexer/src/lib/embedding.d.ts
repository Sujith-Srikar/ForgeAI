import type { ChangedFile, FileContent } from './github.js';
export declare function indexCodebase(files: FileContent[], params: {
    repoId: string;
    branchId: string;
    jobId: string;
    owner: string;
    repo: string;
}): Promise<number>;
export declare function indexChangedFiles(changedFiles: ChangedFile[], params: {
    repoId: string;
    branchId: string;
    jobId: string;
    owner: string;
    repo: string;
}): Promise<{
    indexedCount: number;
    removedCount: number;
}>;
//# sourceMappingURL=embedding.d.ts.map