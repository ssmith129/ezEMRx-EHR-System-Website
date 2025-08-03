import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { 
  BarChart3, 
  Users, 
  Calendar,
  TrendingUp,
  Plus,
  Settings,
  Maximize2,
  MoreHorizontal
} from 'lucide-react';
import { PatientFlowChart, ComplianceChart, ActivityMetricsChart } from './ChartComponents';

const ResponsiveGridLayout = WidthProvider(Responsive);

interface Widget {
  id: string;
  title: string;
  component: React.ComponentType<any>;
  defaultSize: { w: number; h: number };
  minSize: { w: number; h: number };
  props?: any;
}

const availableWidgets: Widget[] = [
  {
    id: 'patient-flow',
    title: 'Patient Flow',
    component: PatientFlowChart,
    defaultSize: { w: 6, h: 4 },
    minSize: { w: 4, h: 3 }
  },
  {
    id: 'compliance',
    title: 'Compliance Overview',
    component: ComplianceChart,
    defaultSize: { w: 6, h: 4 },
    minSize: { w: 4, h: 3 }
  },
  {
    id: 'activity-metrics',
    title: 'Activity Metrics',
    component: ActivityMetricsChart,
    defaultSize: { w: 12, h: 4 },
    minSize: { w: 6, h: 3 }
  }
];

export default function EnhancedDashboard() {
  const [layouts, setLayouts] = useState({
    lg: [
      { i: 'patient-flow', x: 0, y: 0, w: 6, h: 4 },
      { i: 'compliance', x: 6, y: 0, w: 6, h: 4 },
      { i: 'activity-metrics', x: 0, y: 4, w: 12, h: 4 }
    ]
  });
  
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [activeWidgets, setActiveWidgets] = useState(['patient-flow', 'compliance', 'activity-metrics']);

  const handleLayoutChange = (layout: any, layouts: any) => {
    setLayouts(layouts);
    // Save to localStorage or backend
    localStorage.setItem('dashboardLayouts', JSON.stringify(layouts));
  };

  const addWidget = (widgetId: string) => {
    if (!activeWidgets.includes(widgetId)) {
      const widget = availableWidgets.find(w => w.id === widgetId);
      if (widget) {
        setActiveWidgets([...activeWidgets, widgetId]);
        
        // Add to layout
        const newLayout = {
          i: widgetId,
          x: 0,
          y: 0,
          w: widget.defaultSize.w,
          h: widget.defaultSize.h
        };
        
        setLayouts(prev => ({
          ...prev,
          lg: [...prev.lg, newLayout]
        }));
      }
    }
  };

  const removeWidget = (widgetId: string) => {
    setActiveWidgets(activeWidgets.filter(id => id !== widgetId));
    setLayouts(prev => ({
      ...prev,
      lg: prev.lg.filter(item => item.i !== widgetId)
    }));
  };

  return (
    <div className="p-6 h-full">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back, Dr. Chen. Here's your clinic overview.
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsCustomizing(!isCustomizing)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isCustomizing 
                ? 'bg-primary-600 text-white' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Settings className="h-4 w-4 mr-2 inline" />
            {isCustomizing ? 'Done Customizing' : 'Customize'}
          </motion.button>
        </div>
      </div>

      {/* Widget Library (shown when customizing) */}
      {isCustomizing && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-6 p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300"
        >
          <h3 className="text-sm font-medium text-gray-900 mb-3">Available Widgets</h3>
          <div className="flex flex-wrap gap-2">
            {availableWidgets.map(widget => (
              <button
                key={widget.id}
                onClick={() => addWidget(widget.id)}
                disabled={activeWidgets.includes(widget.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeWidgets.includes(widget.id)
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Plus className="h-4 w-4 mr-1 inline" />
                {widget.title}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Responsive Grid Layout */}
      <ResponsiveGridLayout
        className="layout"
        layouts={layouts}
        onLayoutChange={handleLayoutChange}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={60}
        isDraggable={isCustomizing}
        isResizable={isCustomizing}
      >
        {activeWidgets.map(widgetId => {
          const widget = availableWidgets.find(w => w.id === widgetId);
          if (!widget) return null;

          const Component = widget.component;
          
          return (
            <div key={widgetId} className="bg-white rounded-xl shadow-soft border border-gray-100">
              {/* Widget Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">{widget.title}</h3>
                <div className="flex items-center space-x-2">
                  <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                    <Maximize2 className="h-4 w-4" />
                  </button>
                  {isCustomizing && (
                    <button
                      onClick={() => removeWidget(widgetId)}
                      className="p-1 text-red-400 hover:text-red-600 rounded"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              {/* Widget Content */}
              <div className="p-4 h-full">
                <Component {...widget.props} />
              </div>
            </div>
          );
        })}
      </ResponsiveGridLayout>
    </div>
  );
}