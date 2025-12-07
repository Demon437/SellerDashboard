import React from 'react';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = [
  'Electronics',
  'Machinery',
  'Textile',
  'FMCG',
  'Hardware',
  'Chemicals',
  'Agriculture',
  'Packaging',
  'Furniture',
  'Medical Equipment',
];

export default function ProductFilters({ selectedCategory, onCategoryChange, onClear }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-slate-600" />
          <h3 className="font-semibold text-slate-900">Filters</h3>
        </div>
        {selectedCategory && (
          <Button variant="ghost" size="sm" onClick={onClear} className="text-slate-500 hover:text-red-500">
            <X className="w-4 h-4 mr-1" />
            Clear
          </Button>
        )}
      </div>
      
      <Accordion type="single" collapsible defaultValue="category">
        <AccordionItem value="category" className="border-none">
          <AccordionTrigger className="text-sm font-medium text-slate-900 hover:no-underline py-3">
            All Categories
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-2">
              {categories.map((category) => (
                <div key={category} className="flex items-center">
                  <Checkbox 
                    id={category} 
                    checked={selectedCategory === category}
                    onCheckedChange={(checked) => onCategoryChange(checked ? category : null)}
                    className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                  />
                  <Label 
                    htmlFor={category} 
                    className="ml-3 text-sm text-slate-600 cursor-pointer hover:text-blue-600 transition-colors"
                  >
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}