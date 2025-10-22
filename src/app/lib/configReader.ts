import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { IEntity, IRule } from './types';

const configDir = path.join(process.cwd(), 'config');

export function loadEntities(): IEntity[] {
    const filePath = path.join(configDir, 'entidades.yaml');

    const fileContents = fs.readFileSync(filePath, 'utf8');

    return yaml.load(fileContents) as IEntity[];
}

export function loadRules(): IRule[] {
    const filePath =  path.join(configDir, 'regras.yaml');

    const fileContents = fs.readFileSync(filePath, 'utf8');

    return yaml.load(fileContents) as IRule[];
}