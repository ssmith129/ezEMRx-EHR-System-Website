import React, { useState, useRef, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
  Filler,
  TimeScale,
  ScatterController
} from 'chart.js';
import {
  Line,
  Bar,
  Scatter,
  Bubble
} from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { 
  ZoomIn, 
  ZoomOut, 
  Download, 
  Maximize2, 
  Filter,
  Calendar,
  TrendingUp,
  BarChart3
} from 'lucide-react';

// Register additional Chart.js components for desktop features
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  TimeScale,
  ScatterController
);

interface AdvancedChartProps {
  title: string;
  data: ChartData<any>;
  type: 'line' | 'bar' | 'scatter' | 'bubble';
  height?: number;
  interactive?: boolean;
  exportable?: boolean;
  zoomable?: boolean;
  filterable?: boolean;
}

export const AdvancedChart: React.FC<AdvancedChartProps> = ({
  title,
  data,
  type,
  height = 400,
  interactive = true,
  exportable = true,
  zoomable = true,
  filterable = true
}) => {
  const chartRef = useRef<any>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedDataPoints, setSelectedDataPoints] = useState<number[]>([]);
  const [chartData, setChartData] = useState(data);
  const [showFilters, setShowFilters] = useState(false);

  // Desktop-specific chart options
  const options: ChartOptions<any> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            family: 'Inter'
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          afterLabel: (context) => {
            // Add additional context for healthcare data
            if (context.dataset.label?.includes('Patient')) {
              return `Trend: ${context.parsed.y > 50 ? 'Increasing' : 'Stable'}`;
            }
            return '';
          }
        }
      },
      zoom: zoomable ? {
        pan: {
          enabled: true,
          mode: 'xy'
        },
        zoom: {
          wheel: {
            enabled: true,
          },
          pinch: {
            enabled: true
          },
          mode: 'xy',
        }
      } : undefined
    },
    scales: {
      x: {
        display: true,
        grid: {
          color: '#f3f4f6'
        },
        ticks: {
          font: {
            size: 11,
            family: 'Inter'
          }
        }
      },
      y: {
        display: true,
        grid: {
          color: '#f3f4f6'
        },
        ticks: {
          font: {
            size: 11,
            family: 'Inter'
          }
        }
      }
    },
    onHover: (event, activeElements) => {
      if (interactive && activeElements.length > 0) {
        // Add visual feedback for hover
        event.native!.target!.style.cursor = 'pointer';
      } else {
        event.native!.target!.style.cursor = 'default';
      }
    },
    onClick: (event, activeElements) => {
      if (interactive && activeElements.length > 0) {
        const points = activeElements.map(element => element.index);
        setSelectedDataPoints(points);
        
        // Trigger drill-down or detail view
        console.log('Selected data points:', points);
      }
    }
  };

  const handleExport = async (format: 'png' | 'svg' | 'csv') => {
    if (!chartRef.current) return;

    switch (format) {
      case 'png':
        const canvas = chartRef.current.canvas;
        const url = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `${title.toLowerCase().replace(/\s+/g, '-')}.png`;
        link.href = url;
        link.click();
        break;
      
      case 'csv':
        // Export chart data as CSV
        const csvData = data.datasets.map(dataset => ({
          label: dataset.label,
          data: dataset.data
        }));
        console.log('Exporting CSV:', csvData);
        break;
      
      case 'svg':
        // SVG export would require additional library
        console.log('SVG export not implemented');
        break;
    }
  };

  const handleZoom = (direction: 'in' | 'out' | 'reset') => {
    if (!chartRef.current) return;

    const chart = chartRef.current;
    
    switch (direction) {
      case 'in':
        chart.zoom(1.1);
        break;
      case 'out':
        chart.zoom(0.9);
        break;
      case 'reset':
        chart.resetZoom();
        break;
    }
  };

  const renderChart = () => {
    const commonProps = {
      ref: chartRef,
      data: chartData,
      options,
      height
    };

    switch (type) {
      case 'line':
        return <Line {...commonProps} />;
      case 'bar':
        return <Bar {...commonProps} />;
      case 'scatter':
        return <Scatter {...commonProps} />;
      case 'bubble':
        return <Bubble {...commonProps} />;
      default:
        return <Line {...commonProps} />;
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-soft border border-gray-100 ${
      isFullscreen ? 'fixed inset-4 z-50' : ''
    }`}>
      {/* Enhanced Chart Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="bg-primary-100 p-2 rounded-lg">
            {type === 'line' ? <TrendingUp className="h-5 w-5 text-primary-600" /> 
                             : <BarChart3 className="h-5 w-5 text-primary-600" />}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500">
              {selectedDataPoints.length > 0 
                ? `${selectedDataPoints.length} data points selected` 
                : 'Click data points for details'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {filterable && (
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-lg transition-colors ${
                showFilters ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'
              }`}
              title="Toggle Filters"
            >
              <Filter className="h-4 w-4" />
            </button>
          )}
          
          {zoomable && (
            <>
              <button
                onClick={() => handleZoom('in')}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                title="Zoom In"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleZoom('out')}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                title="Zoom Out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
            </>
          )}

          {exportable && (
            <div className="relative group">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Download className="h-4 w-4" />
              </button>
              <div className="absolute right-0 top-full mt-2 w-32 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button
                  onClick={() => handleExport('png')}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 rounded-t-lg"
                >
                  Export PNG
                </button>
                <button
                  onClick={() => handleExport('csv')}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 rounded-b-lg"
                >
                  Export CSV
                </button>
              </div>
            </div>
          )}

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            title="Toggle Fullscreen"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-b border-gray-100 p-4 bg-gray-50"
        >
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <select className="text-sm border border-gray-300 rounded-md px-3 py-1">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 3 months</option>
                <option>Last year</option>
              </select>
            </div>
            <button
              onClick={() => handleZoom('reset')}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Reset View
            </button>
          </div>
        </motion.div>
      )}

      {/* Chart Content */}
      <div className="p-6" style={{ height: height + 'px' }}>
        {renderChart()}
      </div>

      {/* Chart Footer with Data Summary */}
      <div className="border-t border-gray-100 p-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <span>Data points: {data.labels?.length || 0}</span>
            <span>•</span>
            <span>Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
          {selectedDataPoints.length > 0 && (
            <button
              onClick={() => setSelectedDataPoints([])}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Clear selection
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdvancedChart;