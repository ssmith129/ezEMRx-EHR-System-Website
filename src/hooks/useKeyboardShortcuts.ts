import { useHotkeys } from 'react-hotkeys-hook';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '../components/NotificationSystem';

export interface KeyboardShortcut {
  key: string;
  description: string;
  action: () => void;
  category: string;
}

export const useKeyboardShortcuts = () => {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  // Navigation shortcuts
  useHotkeys('alt+d', () => navigate('/app/dashboard'), { description: 'Go to Dashboard' });
  useHotkeys('alt+p', () => navigate('/app/patients/search'), { description: 'Search Patients' });
  useHotkeys('alt+c', () => navigate('/app/charting'), { description: 'New Chart' });
  useHotkeys('alt+r', () => navigate('/app/reports'), { description: 'View Reports' });
  useHotkeys('alt+s', () => navigate('/app/settings'), { description: 'Open Settings' });

  // Quick actions
  useHotkeys('cmd+shift+n, ctrl+shift+n', () => {
    // Quick new patient action
    addNotification({
      type: 'info',
      title: 'Quick Action',
      message: 'New patient workflow started',
    });
  }, { description: 'New Patient' });

  useHotkeys('cmd+shift+f, ctrl+shift+f', () => {
    // Global search
    document.getElementById('global-search')?.focus();
  }, { description: 'Global Search' });

  // Form shortcuts
  useHotkeys('cmd+s, ctrl+s', (e) => {
    e.preventDefault();
    // Trigger save on current form
    const saveButton = document.querySelector('[data-save-button]') as HTMLButtonElement;
    if (saveButton) {
      saveButton.click();
    }
  }, { description: 'Save Current Form' });

  useHotkeys('cmd+enter, ctrl+enter', (e) => {
    e.preventDefault();
    // Submit current form
    const submitButton = document.querySelector('[data-submit-button]') as HTMLButtonElement;
    if (submitButton) {
      submitButton.click();
    }
  }, { description: 'Submit Form' });

  // Panel toggles
  useHotkeys('cmd+b, ctrl+b', () => {
    // Toggle right panel
    const event = new CustomEvent('toggle-right-panel');
    window.dispatchEvent(event);
  }, { description: 'Toggle Right Panel' });

  useHotkeys('cmd+j, ctrl+j', () => {
    // Toggle bottom panel
    const event = new CustomEvent('toggle-bottom-panel');
    window.dispatchEvent(event);
  }, { description: 'Toggle Bottom Panel' });

  const shortcuts: KeyboardShortcut[] = [
    // Navigation
    { key: 'Alt + D', description: 'Go to Dashboard', action: () => navigate('/app/dashboard'), category: 'Navigation' },
    { key: 'Alt + P', description: 'Search Patients', action: () => navigate('/app/patients/search'), category: 'Navigation' },
    { key: 'Alt + C', description: 'New Chart', action: () => navigate('/app/charting'), category: 'Navigation' },
    { key: 'Alt + R', description: 'View Reports', action: () => navigate('/app/reports'), category: 'Navigation' },
    
    // Quick Actions
    { key: '⌘ + K', description: 'Command Palette', action: () => {}, category: 'Quick Actions' },
    { key: '⌘ + Shift + N', description: 'New Patient', action: () => {}, category: 'Quick Actions' },
    { key: '⌘ + Shift + F', description: 'Global Search', action: () => {}, category: 'Quick Actions' },
    
    // Forms
    { key: '⌘ + S', description: 'Save Form', action: () => {}, category: 'Forms' },
    { key: '⌘ + Enter', description: 'Submit Form', action: () => {}, category: 'Forms' },
    
    // Interface
    { key: '⌘ + B', description: 'Toggle Right Panel', action: () => {}, category: 'Interface' },
    { key: '⌘ + J', description: 'Toggle Bottom Panel', action: () => {}, category: 'Interface' },
    { key: 'F11', description: 'Fullscreen Mode', action: () => {}, category: 'Interface' },
  ];

  return { shortcuts };
};

export default useKeyboardShortcuts;