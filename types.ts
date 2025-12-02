export interface TimelineItem {
  period: string;
  title: string;
  description: string;
}

export interface BudgetCategory {
  category: string;
  items: string[];
  cost: string;
  note?: string;
}

export interface BenefitItem {
  title: string;
  description: string;
}

export interface ChecklistItem {
  label: string;
  checked: boolean;
  note?: string;
}