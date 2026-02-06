import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { IEntity, IRule } from './types';

const configDir = path.join(process.cwd(), 'config');

let cachedEntities: IEntity[] | null = null;
let cachedRules: IRule[] | null = null;

export function loadEntities(): IEntity[] {
    if (cachedEntities) {
        return cachedEntities;
    }
    const filePath = path.join(configDir, 'entidades.yaml');

    const fileContents = fs.readFileSync(filePath, 'utf8');

    cachedEntities = yaml.load(fileContents) as IEntity[];
    return cachedEntities;
}

export function loadRules(): IRule[] {
    if (cachedRules) {
        return cachedRules;
    }
    const filePath =  path.join(configDir, 'regras.yaml');

    const fileContents = fs.readFileSync(filePath, 'utf8');

    cachedRules = yaml.load(fileContents) as IRule[];
    return cachedRules;
}