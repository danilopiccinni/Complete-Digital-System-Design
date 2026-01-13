import { useState } from 'react';
import { ChevronDown, ChevronRight, X } from 'lucide-react';
import { categories, subcategories } from '../data/products';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Separator } from './ui/separator';

interface FilterSidebarProps {
  filters: {
    categories: string[];
    subcategories: string[];
    lengths: number[];
    applications: string[];
    inStock: boolean;
  };
  onFilterChange: (filters: FilterSidebarProps['filters']) => void;
  onReset: () => void;
}

export function FilterSidebar({ filters, onFilterChange, onReset }: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    subcategory: true,
    length: true,
    application: true,
    stock: true
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, categoryId]
      : filters.categories.filter(c => c !== categoryId);
    onFilterChange({ ...filters, categories: newCategories });
  };

  const handleSubcategoryChange = (subcategory: string, checked: boolean) => {
    const newSubcategories = checked
      ? [...filters.subcategories, subcategory]
      : filters.subcategories.filter(s => s !== subcategory);
    onFilterChange({ ...filters, subcategories: newSubcategories });
  };

  const handleLengthChange = (length: number, checked: boolean) => {
    const newLengths = checked
      ? [...filters.lengths, length]
      : filters.lengths.filter(l => l !== length);
    onFilterChange({ ...filters, lengths: newLengths });
  };

  const handleApplicationChange = (application: string, checked: boolean) => {
    const newApplications = checked
      ? [...filters.applications, application]
      : filters.applications.filter(a => a !== application);
    onFilterChange({ ...filters, applications: newApplications });
  };

  const availableLengths = [1100, 2000, 2200, 2300, 2750, 3300, 5500];
  const availableApplications = [
    'Porta interna',
    'Filo muro',
    'Porta pivot',
    'Battiscopa',
    'Fughe ombra',
    'Cartongesso',
    'Muratura'
  ];

  const hasActiveFilters = 
    filters.categories.length > 0 ||
    filters.subcategories.length > 0 ||
    filters.lengths.length > 0 ||
    filters.applications.length > 0 ||
    filters.inStock;

  return (
    <div className="w-full bg-white border border-gray-200 rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-gray-900">Filtri</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="h-auto p-1 text-gray-500 hover:text-gray-900"
          >
            <X className="w-4 h-4 mr-1" />
            Reset
          </Button>
        )}
      </div>

      {/* Categoria */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('category')}
          className="flex items-center justify-between w-full text-sm font-medium text-gray-900 mb-3"
        >
          Categoria
          {expandedSections.category ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
        {expandedSections.category && (
          <div className="space-y-2.5">
            {categories.map(category => (
              <div key={category.id} className="flex items-center gap-2">
                <Checkbox
                  id={`cat-${category.id}`}
                  checked={filters.categories.includes(category.id)}
                  onCheckedChange={(checked) => 
                    handleCategoryChange(category.id, checked as boolean)
                  }
                />
                <Label
                  htmlFor={`cat-${category.id}`}
                  className="text-sm text-gray-700 cursor-pointer flex-1"
                >
                  {category.name}
                  <span className="text-gray-400 ml-1">({category.count})</span>
                </Label>
              </div>
            ))}
          </div>
        )}
      </div>

      <Separator className="my-6" />

      {/* Sottocategoria */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('subcategory')}
          className="flex items-center justify-between w-full text-sm font-medium text-gray-900 mb-3"
        >
          Tipologia
          {expandedSections.subcategory ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
        {expandedSections.subcategory && (
          <div className="space-y-2.5">
            {Object.entries(subcategories).flatMap(([_, subs]) => 
              subs.map(sub => (
                <div key={sub} className="flex items-center gap-2">
                  <Checkbox
                    id={`sub-${sub}`}
                    checked={filters.subcategories.includes(sub)}
                    onCheckedChange={(checked) => 
                      handleSubcategoryChange(sub, checked as boolean)
                    }
                  />
                  <Label
                    htmlFor={`sub-${sub}`}
                    className="text-sm text-gray-700 cursor-pointer"
                  >
                    {sub}
                  </Label>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <Separator className="my-6" />

      {/* Lunghezza */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('length')}
          className="flex items-center justify-between w-full text-sm font-medium text-gray-900 mb-3"
        >
          Lunghezza (mm)
          {expandedSections.length ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
        {expandedSections.length && (
          <div className="space-y-2.5">
            {availableLengths.map(length => (
              <div key={length} className="flex items-center gap-2">
                <Checkbox
                  id={`len-${length}`}
                  checked={filters.lengths.includes(length)}
                  onCheckedChange={(checked) => 
                    handleLengthChange(length, checked as boolean)
                  }
                />
                <Label
                  htmlFor={`len-${length}`}
                  className="text-sm text-gray-700 cursor-pointer"
                >
                  {length} mm
                </Label>
              </div>
            ))}
          </div>
        )}
      </div>

      <Separator className="my-6" />

      {/* Applicazione */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('application')}
          className="flex items-center justify-between w-full text-sm font-medium text-gray-900 mb-3"
        >
          Applicazione
          {expandedSections.application ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
        {expandedSections.application && (
          <div className="space-y-2.5">
            {availableApplications.map(app => (
              <div key={app} className="flex items-center gap-2">
                <Checkbox
                  id={`app-${app}`}
                  checked={filters.applications.includes(app)}
                  onCheckedChange={(checked) => 
                    handleApplicationChange(app, checked as boolean)
                  }
                />
                <Label
                  htmlFor={`app-${app}`}
                  className="text-sm text-gray-700 cursor-pointer"
                >
                  {app}
                </Label>
              </div>
            ))}
          </div>
        )}
      </div>

      <Separator className="my-6" />

      {/* Disponibilità */}
      <div>
        <button
          onClick={() => toggleSection('stock')}
          className="flex items-center justify-between w-full text-sm font-medium text-gray-900 mb-3"
        >
          Disponibilità
          {expandedSections.stock ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
        {expandedSections.stock && (
          <div className="flex items-center gap-2">
            <Checkbox
              id="in-stock"
              checked={filters.inStock}
              onCheckedChange={(checked) => 
                onFilterChange({ ...filters, inStock: checked as boolean })
              }
            />
            <Label
              htmlFor="in-stock"
              className="text-sm text-gray-700 cursor-pointer"
            >
              Solo prodotti disponibili
            </Label>
          </div>
        )}
      </div>
    </div>
  );
}
