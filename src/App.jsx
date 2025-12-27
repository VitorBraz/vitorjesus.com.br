import CssBaseline from '@mui/material/CssBaseline';
import Blog from './blog/Blog';
import AppTheme from './shared-theme/AppTheme';

export default function App() {
  return (
    <AppTheme>
      <CssBaseline />
      <Blog />
    </AppTheme>
  );
}
