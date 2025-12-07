import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';

function App() {
  const [image, setImage] = useState(null);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [trajectory, setTrajectory] = useState([]);
  const [showTrajectory, setShowTrajectory] = useState(true);
  const [pathType, setPathType] = useState('linear'); // 'linear' or 'curved'
  const [isExporting, setIsExporting] = useState(false);

  const [settings, setSettings] = useState({
    size: 100,
    edgeThickness: 10,
    edgeRoughness: 50,
    edgeDetail: 5,
    cutoutStyle: 50,
    textureStrength: 30,
    shadowOffsetX: 10,
    shadowOffsetY: 10,
    shadowBlur: 10,
    shadowOpacity: 0.5,
    wiggleSpeed: 5,
    wiggleAmp: 10,
  });

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const img = new Image();
      img.onload = () => setImage(img);
      img.src = URL.createObjectURL(file);
    }
  };

  const handleBackgroundUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const img = new Image();
      img.onload = () => setBackgroundImage(img);
      img.src = URL.createObjectURL(file);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    // Placeholder for export logic
    // In a real app, we'd use MediaRecorder on the canvas stream
    await new Promise(r => setTimeout(r, 2000));
    alert("Export feature would generate a .webm or .mp4 here!");
    setIsExporting(false);
  };

  return (
    <div className="flex h-screen w-full bg-[#1a1a1a] text-white" style={{ overflow: 'auto', display: 'flex', flexDirection: 'row' }}>
      <Editor
        image={image}
        backgroundImage={backgroundImage}
        settings={settings}
        trajectory={trajectory}
        setTrajectory={setTrajectory}
        showTrajectory={showTrajectory}
        pathType={pathType}
      />
      <Sidebar
        settings={settings}
        setSettings={setSettings}
        onUpload={handleUpload}
        onBackgroundUpload={handleBackgroundUpload}
        onExport={handleExport}
        isExporting={isExporting}
        showTrajectory={showTrajectory}
        setShowTrajectory={setShowTrajectory}
        pathType={pathType}
        setPathType={setPathType}
      />
    </div>
  );
}

export default App;
