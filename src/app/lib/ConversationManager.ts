import { loadEntities, loadRules } from "./configReader";
import { checkRules } from "./rulesEngine";
import { IEntity, IResult, ISlots } from "./types";

export class ConversationManager {
    private slots: Partial<ISlots> = {};
    private entities: IEntity[];
    private questionHistory: string[] = [];

    constructor(initialSlots: Partial<ISlots> = {}){
        this.entities = loadEntities();
        this.slots = initialSlots;
    }

    public getSlots(): Partial<ISlots> {
        return this.slots;
    }

    public fillSlots(extractedData: Partial<ISlots>){
        for(const key in extractedData){
            const typedKey = key as keyof ISlots;
            if(extractedData[typedKey] !== null && extractedData[typedKey] !== undefined){
                this.slots[typedKey] = extractedData[typedKey];
            }
        }
    }

    public getNextQuestion(): { question: string; options: string[] } | null {
        const nextEntity = this.entities.find(entity => {
            const isMissing = !this.slots.hasOwnProperty(entity.name);

            const notAsked = !this.questionHistory.includes(entity.name);

            return isMissing && notAsked;
        })

        if (nextEntity){
            this.questionHistory.push(nextEntity.name);
            
            const options = (nextEntity as any).options || [];

            return {question: nextEntity.question, options};
        }

        return null;
    }

    public getResult(): IResult | null {
        const isFormComplete = this.entities.every(
            entity => this.slots.hasOwnProperty(entity.name)
        );

        if(isFormComplete) {
            const rules = loadRules();
            return checkRules(this.slots as ISlots, rules);
        }
        return null;
    }

    public getRemainingEntityNames() : string[] {
        return this.entities
            .filter(entity => !this.slots.hasOwnProperty(entity.name))
            .map(entity => entity.name);
    }

}