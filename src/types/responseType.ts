export type RequestOptions = {
    method: "GET";
}
export type Factoid = {
    banner: string;
    id: string;
};

export type Faq = {
    answer: string;
    category: string;
    qno: string;
    question: string;
};

export type AboutResponse = {
    factoids: Factoid[];
    faq: Faq[];
};

export type StateSummary = {
    state_code: string;
    state_name: string;
};

export type StateTotals = {
    confirmed?: number;
    deceased?: number;
    recovered?: number;
    tested?: number;
    other?: number;
};

export type StateCovidData = {
    total?: StateTotals;
    meta?: {
        population?: number;
        last_updated?: string;
    };
    districts?: Record<string, { total?: StateTotals }>;
};

export type CovidData = Record<string, StateCovidData>;