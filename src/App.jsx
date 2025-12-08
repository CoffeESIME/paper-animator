import React, { useState, useRef } from 'react';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';

function App() {
  const [image, setImage] = useState(null);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [trajectory, setTrajectory] = useState([]);
  const [showTrajectory, setShowTrajectory] = useState(true);
  const [pathType, setPathType] = useState('linear'); // 'linear' or 'curved'
  const [isExporting, setIsExporting] = useState(false);
  const editorRef = useRef(null);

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
    // Contour settings for transparent PNGs
    contourRays: 64,
    contourSmoothing: 3,
    contourThreshold: 10,
    contourPadding: 5,
    // Trajectory speed settings
    trajectorySpeedMode: 'linear',  // 'linear', 'gaussian', 'invertedGaussian'
    trajectorySpeedMultiplier: 1,   // Speed multiplier (0.1 to 5)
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
    if (!editorRef.current) return;

    setIsExporting(true);
    try {
      await editorRef.current.exportVideo();
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed: ' + error.message);
    }
    setIsExporting(false);
  };

  return (
    <div className="flex h-screen w-full bg-[#1a1a1a] text-white" style={{ overflow: 'auto', display: 'flex', flexDirection: 'row' }}>
      <Editor
        ref={editorRef}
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
