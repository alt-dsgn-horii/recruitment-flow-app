/**
 * モデルローダー
 * odata-model-definition.jsonを読み込み、エンティティ情報を提供
 */

import modelDefinition from '../data/odata-model.json';

export interface ModelDefinition {
    namespace: string;
    serviceRoot: string;
    metadataUrl: string;
    entityTypes: Record<string, any>;
    entitySets: Record<string, any>;
    enums: Record<string, any>;
    complexTypes: Record<string, any>;
    queryExamples: any;
}

/**
 * モデル定義を取得
 */
export function getModelDefinition(): ModelDefinition {
    return modelDefinition as ModelDefinition;
}

/**
 * エンティティ型の情報を取得
 */
export function getEntityType(entityName: string) {
    const model = getModelDefinition();
    return model.entityTypes[entityName];
}

/**
 * エンティティセットの情報を取得
 */
export function getEntitySet(entitySetName: string) {
    const model = getModelDefinition();
    return model.entitySets[entitySetName];
}

/**
 * すべてのエンティティセット名を取得
 */
export function getAllEntitySetNames(): string[] {
    const model = getModelDefinition();
    return Object.keys(model.entitySets);
}

/**
 * エンティティのプロパティ一覧を取得
 */
export function getEntityProperties(entityName: string): Record<string, any> {
    const entityType = getEntityType(entityName);
    return entityType?.properties || {};
}

/**
 * エンティティのナビゲーションプロパティ一覧を取得
 */
export function getEntityNavigationProperties(entityName: string): Record<string, any> {
    const entityType = getEntityType(entityName);
    return entityType?.navigationProperties || {};
}
