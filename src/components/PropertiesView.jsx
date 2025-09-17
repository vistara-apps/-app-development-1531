import { PropertyCard } from './PropertyCard';
import { Plus, Filter, Search } from 'lucide-react';
import { useState } from 'react';

export function PropertiesView({ 
  properties, 
  selectedProperty, 
  onPropertySelect 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || property.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const propertyTypes = ['all', ...new Set(properties.map(p => p.type.toLowerCase()))];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary mb-2">
            Property Portfolio
          </h1>
          <p className="text-dark-text-secondary">
            Manage and monitor all your rental properties
          </p>
        </div>
        
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Property
        </button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search properties..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded-lg text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-dark-text-secondary" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 bg-dark-card border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50"
          >
            {propertyTypes.map(type => (
              <option key={type} value={type}>
                {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <PropertyCard
            key={property.propertyId}
            property={property}
            variant="detailed"
            isSelected={selectedProperty?.propertyId === property.propertyId}
            onClick={() => onPropertySelect(property)}
          />
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-dark-card rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-dark-text-secondary" />
          </div>
          <h3 className="text-lg font-medium text-dark-text-primary mb-2">
            No properties found
          </h3>
          <p className="text-dark-text-secondary">
            Try adjusting your search terms or filters
          </p>
        </div>
      )}

      {/* Portfolio Summary */}
      <div className="card">
        <h3 className="text-lg font-semibold text-dark-text-primary mb-6">
          Portfolio Summary
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-dark-text-primary mb-1">
              {properties.length}
            </p>
            <p className="text-sm text-dark-text-secondary">Total Properties</p>
          </div>
          
          <div className="text-center">
            <p className="text-2xl font-bold text-green-400 mb-1">
              ${properties.reduce((sum, p) => sum + p.monthlyRevenue, 0).toLocaleString()}
            </p>
            <p className="text-sm text-dark-text-secondary">Monthly Revenue</p>
          </div>
          
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-400 mb-1">
              {(properties.reduce((sum, p) => sum + p.occupancyRate, 0) / properties.length).toFixed(1)}%
            </p>
            <p className="text-sm text-dark-text-secondary">Avg Occupancy</p>
          </div>
          
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-400 mb-1">
              {(properties.reduce((sum, p) => sum + p.avgRating, 0) / properties.length).toFixed(1)}
            </p>
            <p className="text-sm text-dark-text-secondary">Avg Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
}