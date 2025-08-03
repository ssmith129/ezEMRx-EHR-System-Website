import React, { useState } from 'react';
import { Resizable } from 'react-resizable';
import { useHotkeys } from 'react-hotkeys-hook';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PanelLeftOpen, 
  PanelRightOpen, 
  Maximize2, 
  Minimize2,
  Search,
  Command
} from 'lucide-react';

interface DesktopLayoutProps {
  children: React.ReactNode;
  rightPanel?: React.ReactNode;
  bottomPanel?: React.ReactNode;
  showCommandPalette?: boolean;
}

export default function DesktopLayout({ 
  children, 
  rightPanel, 
  bottomPanel,
  showCommandPalette = false 
}: DesktopLayoutProps) {
  const [leftPanelWidth, setLeftPanelWidth] = useState(280);
  const [rightPanelWidth, setRightPanelWidth] = useState(400);
  const [bottomPanelHeight, setBottomPanelHeight] = useState(300);
  const [rightPanelVisible, setRightPanelVisible] = useState(!!rightPanel);
  const [bottomPanelVisible, setBottomPanelVisible] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Keyboard shortcuts for desktop power users
  useHotkeys('cmd+k, ctrl+k', () => setCommandPaletteOpen(true));
  useHotkeys('cmd+b, ctrl+b', () => setRightPanelVisible(!rightPanelVisible));
  useHotkeys('cmd+j, ctrl+j', () => setBottomPanelVisible(!bottomPanelVisible));
  useHotkeys('f11', () => setIsFullscreen(!isFullscreen));
  useHotkeys('escape', () => {
    setCommandPaletteOpen(false);
    setIsFullscreen(false);
  });

  return (
    <div className={`flex h-screen bg-gray-50 ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Enhanced Sidebar */}
      <Resizable
        width={leftPanelWidth}
        height={0}
        onResize={(e, { size }) => setLeftPanelWidth(size.width)}
        minConstraints={[240, 0]}
        maxConstraints={[400, 0]}
        axis="x"
        resizeHandles={['e']}
      >
        <div 
          className="bg-white border-r border-gray-200 flex flex-col"
          style={{ width: leftPanelWidth }}
        >
          {/* Sidebar content with enhanced navigation */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-gray-900">ezEMRx</h1>
              <button
                onClick={() => setCommandPaletteOpen(true)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                title="Command Palette (⌘K)"
              >
                <Command className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          {/* Enhanced navigation with better organization */}
          <nav className="flex-1 p-4 space-y-6">
            {/* Quick actions */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <QuickActionButton 
                  icon={<Search className="h-4 w-4" />}
                  label="Find Patient"
                  shortcut="⌘P"
                />
              </div>
            </div>
            
            {/* Main navigation */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Main
              </h3>
              {/* Navigation items */}
            </div>
          </nav>
        </div>
      </Resizable>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Enhanced Header with breadcrumbs and actions */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <nav className="flex items-center space-x-2 text-sm">
              <span className="text-gray-500">Dashboard</span>
              <span className="text-gray-300">/</span>
              <span className="text-gray-900">Patient Charts</span>
            </nav>
            
            <div className="flex items-center space-x-3">
              {/* Panel toggles */}
              <button
                onClick={() => setRightPanelVisible(!rightPanelVisible)}
                className={`p-2 rounded-lg transition-colors ${
                  rightPanelVisible ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'
                }`}
                title="Toggle Right Panel (⌘B)"
              >
                <PanelRightOpen className="h-4 w-4" />
              </button>
              
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                title="Toggle Fullscreen (F11)"
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Main content with right panel */}
        <div className="flex flex-1 min-h-0">
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>

          {/* Right Panel */}
          <AnimatePresence>
            {rightPanelVisible && rightPanel && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: rightPanelWidth, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="border-l border-gray-200 bg-white overflow-hidden"
              >
                <Resizable
                  width={rightPanelWidth}
                  height={0}
                  onResize={(e, { size }) => setRightPanelWidth(size.width)}
                  minConstraints={[300, 0]}
                  maxConstraints={[600, 0]}
                  axis="x"
                  resizeHandles={['w']}
                >
                  <div style={{ width: rightPanelWidth }} className="h-full">
                    {rightPanel}
                  </div>
                </Resizable>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Panel */}
        <AnimatePresence>
          {bottomPanelVisible && bottomPanel && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: bottomPanelHeight, opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="border-t border-gray-200 bg-white overflow-hidden"
            >
              <Resizable
                width={0}
                height={bottomPanelHeight}
                onResize={(e, { size }) => setBottomPanelHeight(size.height)}
                minConstraints={[0, 200]}
                maxConstraints={[0, 500]}
                axis="y"
                resizeHandles={['n']}
              >
                <div style={{ height: bottomPanelHeight }}>
                  {bottomPanel}
                </div>
              </Resizable>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Command Palette */}
      <AnimatePresence>
        {commandPaletteOpen && (
          <CommandPalette onClose={() => setCommandPaletteOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

const QuickActionButton: React.FC<{
  icon: React.ReactNode;
  label: string;
  shortcut: string;
  onClick?: () => void;
}> = ({ icon, label, shortcut, onClick }) => (
  <button
    onClick={onClick}
    className="w-full flex items-center justify-between p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors group"
  >
    <div className="flex items-center space-x-3">
      {icon}
      <span>{label}</span>
    </div>
    <kbd className="px-2 py-1 text-xs font-mono bg-gray-100 text-gray-600 rounded group-hover:bg-gray-200">
      {shortcut}
    </kbd>
  </button>
);

const CommandPalette: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-start justify-center pt-20 z-50"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.95, opacity: 0 }}
      className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="p-4 border-b border-gray-200">
        <input
          type="text"
          placeholder="Search for patients, actions, or navigate..."
          className="w-full px-4 py-3 text-lg border-0 focus:outline-none focus:ring-0"
          autoFocus
        />
      </div>
      <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
        {/* Command results */}
        <div className="text-sm text-gray-500 px-3 py-2">Recent Patients</div>
        <div className="text-sm text-gray-500 px-3 py-2">Quick Actions</div>
        <div className="text-sm text-gray-500 px-3 py-2">Navigation</div>
      </div>
    </motion.div>
  </motion.div>
);