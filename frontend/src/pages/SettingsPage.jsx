import { useState, useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";

const SettingsPage = () => {
  const allThemes = [
    "light", "dark", "cupcake", "bumblebee", "emerald", "corporate",
    "synthwave", "retro", "cyberpunk", "valentine", "halloween", "garden",
    "forest", "aqua", "lofi", "pastel", "fantasy", "wireframe", "black",
    "luxury", "dracula", "cmyk", "autumn", "business", "acid", "lemonade",
    "night", "coffee", "winter"
  ];

  // Load theme & dark mode from localStorage
  const savedTheme = localStorage.getItem("theme");
  const savedDarkMode = JSON.parse(localStorage.getItem("darkMode"));

  const [theme, setTheme] = useState(savedTheme || "light");
  const [darkMode, setDarkMode] = useState(savedDarkMode || false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const handleDarkModeToggle = () => {
    setDarkMode(!darkMode);

    // Only change the theme when enabling dark mode
    if (!darkMode) {
      setTheme("dark");
    } else if (theme === "dark") {
      setTheme("light"); // Reset to default if disabling dark mode
    }
  };

  const handleSaveSettings = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-base-200">
      <div className="card w-full max-w-md shadow-xl bg-base-100 p-6">
        <h2 className="text-2xl font-bold mb-4">Settings</h2>

        {/* Theme Selector */}
        <div className="mb-4">
          <label className="block text-lg font-semibold mb-2">Theme</label>
          <select
            className="select select-bordered w-full"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
          >
            {allThemes.map((t) => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Dark Mode Toggle */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-semibold">Dark Mode</span>
          <input
            type="checkbox"
            className="toggle"
            checked={darkMode}
            onChange={handleDarkModeToggle}
          />
        </div>

        {/* Save Button */}
        <button className="btn btn-primary w-full" onClick={handleSaveSettings}>
          Save Settings
        </button>
      </div>

      {/* Toast Notification Component */}
      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
};

export default SettingsPage;
