import React from 'react';
import { Download, Upload, Eye, Settings, FileText, Palette, Sun, Play } from 'lucide-react';

const Sidebar = ({ settings, setSettings, onUpload, onBackgroundUpload, onExport, isExporting, showTrajectory, setShowTrajectory, pathType, setPathType }) => {
    const handleChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: parseFloat(value) }));
    };

    return (
        <div className="control-panel">
            <div className="panel-title">File Operations</div>

            {/* File Upload Buttons */}
            <div className="button-group">
                <label className="btn-file" title="Upload Main Image">
                    <Upload />
                    <span>Image</span>
                    <input type="file" style={{ display: 'none' }} accept="image/png,image/jpeg" onChange={onUpload} />
                </label>
                <label className="btn-file" title="Upload Background Image">
                    <Upload />
                    <span>Background</span>
                    <input type="file" style={{ display: 'none' }} accept="image/png,image/jpeg" onChange={onBackgroundUpload} />
                </label>
            </div>

            {/* Show Trajectory Path Toggle */}
            <div className="toggle-row">
                <span className="icon"><Eye /></span>
                <label>Show Trajectory Path</label>
                <button
                    className={`toggle-switch ${showTrajectory ? 'active' : ''}`}
                    onClick={() => setShowTrajectory(!showTrajectory)}
                >
                    <div className="toggle-switch-knob" />
                </button>
            </div>

            {/* Linear / Curved Toggle */}
            <div className="button-pair">
                <button
                    className={`btn-toggle ${pathType === 'linear' ? 'active' : ''}`}
                    onClick={() => setPathType('linear')}
                >
                    Linear
                </button>
                <button
                    className={`btn-toggle ${pathType === 'curved' ? 'active' : ''}`}
                    onClick={() => setPathType('curved')}
                >
                    Curved
                </button>
            </div>

            {/* Trajectory Speed Section */}
            <div className="section">
                <div className="section-title">
                    <span className="section-icon">🚀</span>
                    Trajectory Speed
                </div>

                {/* Speed Mode Selection */}
                <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
                    <button
                        className={`btn-toggle ${settings.trajectorySpeedMode === 'linear' ? 'active' : ''}`}
                        onClick={() => setSettings(prev => ({ ...prev, trajectorySpeedMode: 'linear' }))}
                        style={{ flex: 1, fontSize: '11px', padding: '8px 4px' }}
                        title="Uniform speed throughout"
                    >
                        Uniform
                    </button>
                    <button
                        className={`btn-toggle ${settings.trajectorySpeedMode === 'gaussian' ? 'active' : ''}`}
                        onClick={() => setSettings(prev => ({ ...prev, trajectorySpeedMode: 'gaussian' }))}
                        style={{ flex: 1, fontSize: '11px', padding: '8px 4px' }}
                        title="Slow → Fast → Slow"
                    >
                        Ease In/Out
                    </button>
                    <button
                        className={`btn-toggle ${settings.trajectorySpeedMode === 'invertedGaussian' ? 'active' : ''}`}
                        onClick={() => setSettings(prev => ({ ...prev, trajectorySpeedMode: 'invertedGaussian' }))}
                        style={{ flex: 1, fontSize: '11px', padding: '8px 4px' }}
                        title="Fast → Slow → Fast"
                    >
                        Accel/Decel
                    </button>
                </div>

                {/* Speed Multiplier */}
                <div className="slider-group">
                    <div className="slider-label">
                        <span>Speed Multiplier</span>
                        <span style={{ color: '#8b7d6b', fontSize: '11px' }}>x{settings.trajectorySpeedMultiplier}</span>
                    </div>
                    <input
                        type="range"
                        min="0.1"
                        max="5"
                        step="0.1"
                        value={settings.trajectorySpeedMultiplier}
                        onChange={(e) => handleChange('trajectorySpeedMultiplier', e.target.value)}
                        className="slider"
                    />
                </div>
            </div>

            {/* General Settings */}
            <div className="section">
                <div className="section-title">
                    <span className="section-icon">⚙</span>
                    General Settings
                </div>
                <div className="slider-group">
                    <div className="slider-label">
                        <span>Size</span>
                    </div>
                    <input
                        type="range"
                        min="10"
                        max="200"
                        value={settings.size}
                        onChange={(e) => handleChange('size', e.target.value)}
                        className="slider"
                    />
                </div>
            </div>

            {/* Paper Edge */}
            <div className="section">
                <div className="section-title">
                    <span className="section-icon">📄</span>
                    Paper Edge
                </div>
                <div className="slider-group">
                    <div className="slider-label">
                        <span>Thickness</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="50"
                        value={settings.edgeThickness}
                        onChange={(e) => handleChange('edgeThickness', e.target.value)}
                        className="slider"
                    />
                </div>

                <div className="two-column">
                    <div className="slider-group">
                        <div className="slider-label">Roughness</div>
                        <input
                            type="range"
                            min="0"
                            max="50"
                            value={settings.edgeRoughness}
                            onChange={(e) => handleChange('edgeRoughness', e.target.value)}
                            className="slider"
                        />
                    </div>
                    <div className="slider-group">
                        <div className="slider-label">Detail</div>
                        <input
                            type="range"
                            min="1"
                            max="20"
                            step="1"
                            value={settings.edgeDetail}
                            onChange={(e) => handleChange('edgeDetail', e.target.value)}
                            className="slider"
                        />
                    </div>
                </div>

                <div className="slider-group">
                    <div className="slider-label">
                        <span>Cutout Style</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={settings.cutoutStyle}
                        onChange={(e) => handleChange('cutoutStyle', e.target.value)}
                        className="slider"
                    />
                </div>
            </div>

            {/* Texture */}
            <div className="section">
                <div className="section-title">
                    <span className="section-icon">✨</span>
                    Texture
                </div>
                <div className="slider-group">
                    <div className="slider-label">
                        <span>Texture Strength</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={settings.textureStrength}
                        onChange={(e) => handleChange('textureStrength', e.target.value)}
                        className="slider"
                    />
                </div>
            </div>

            {/* Shadow */}
            <div className="section">
                <div className="section-title">
                    <span className="section-icon">🔲</span>
                    Shadow
                </div>
                <div className="two-column">
                    <div className="slider-group">
                        <div className="slider-label">Offset X</div>
                        <input
                            type="range"
                            min="-50"
                            max="50"
                            value={settings.shadowOffsetX}
                            onChange={(e) => handleChange('shadowOffsetX', e.target.value)}
                            className="slider"
                        />
                    </div>
                    <div className="slider-group">
                        <div className="slider-label">Offset Y</div>
                        <input
                            type="range"
                            min="-50"
                            max="50"
                            value={settings.shadowOffsetY}
                            onChange={(e) => handleChange('shadowOffsetY', e.target.value)}
                            className="slider"
                        />
                    </div>
                </div>
                <div className="two-column">
                    <div className="slider-group">
                        <div className="slider-label">Blur</div>
                        <input
                            type="range"
                            min="0"
                            max="50"
                            value={settings.shadowBlur}
                            onChange={(e) => handleChange('shadowBlur', e.target.value)}
                            className="slider"
                        />
                    </div>
                    <div className="slider-group">
                        <div className="slider-label">Opacity</div>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={settings.shadowOpacity}
                            onChange={(e) => handleChange('shadowOpacity', e.target.value)}
                            className="slider"
                        />
                    </div>
                </div>
            </div>

            {/* Animation */}
            <div className="section">
                <div className="section-title">
                    <span className="section-icon">▶</span>
                    Animation
                </div>
                <div className="slider-group">
                    <div className="slider-label">Wiggle Speed</div>
                    <input
                        type="range"
                        min="0"
                        max="20"
                        step="0.1"
                        value={settings.wiggleSpeed}
                        onChange={(e) => handleChange('wiggleSpeed', e.target.value)}
                        className="slider"
                    />
                </div>
                <div className="slider-group">
                    <div className="slider-label">Wiggle Amp</div>
                    <input
                        type="range"
                        min="0"
                        max="50"
                        value={settings.wiggleAmp}
                        onChange={(e) => handleChange('wiggleAmp', e.target.value)}
                        className="slider"
                    />
                </div>
            </div>

            {/* Contour Shape (for transparent PNGs) */}
            <div className="section">
                <div className="section-title">
                    <span className="section-icon">✂️</span>
                    Contour Shape
                </div>
                <div className="slider-group">
                    <div className="slider-label">
                        <span>Detection Rays</span>
                        <span style={{ color: '#8b7d6b', fontSize: '11px' }}>{settings.contourRays}</span>
                    </div>
                    <input
                        type="range"
                        min="8"
                        max="360"
                        step="4"
                        value={settings.contourRays}
                        onChange={(e) => handleChange('contourRays', e.target.value)}
                        className="slider"
                    />
                </div>
                <div className="two-column">
                    <div className="slider-group">
                        <div className="slider-label">
                            <span>Smoothing</span>
                            <span style={{ color: '#8b7d6b', fontSize: '11px' }}>{settings.contourSmoothing}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="25"
                            step="1"
                            value={settings.contourSmoothing}
                            onChange={(e) => handleChange('contourSmoothing', e.target.value)}
                            className="slider"
                        />
                    </div>
                    <div className="slider-group">
                        <div className="slider-label">
                            <span>Threshold</span>
                            <span style={{ color: '#8b7d6b', fontSize: '11px' }}>{settings.contourThreshold}</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="255"
                            step="1"
                            value={settings.contourThreshold}
                            onChange={(e) => handleChange('contourThreshold', e.target.value)}
                            className="slider"
                        />
                    </div>
                </div>
                <div className="slider-group">
                    <div className="slider-label">
                        <span>Padding</span>
                        <span style={{ color: '#8b7d6b', fontSize: '11px' }}>{settings.contourPadding}</span>
                    </div>
                    <input
                        type="range"
                        min="-30"
                        max="100"
                        value={settings.contourPadding}
                        onChange={(e) => handleChange('contourPadding', e.target.value)}
                        className="slider"
                    />
                </div>
            </div>

            {/* Export Button */}
            <button
                className="btn-export"
                onClick={onExport}
                disabled={isExporting}
            >
                {isExporting ? <span>⏳</span> : <Download />}
                <span>{isExporting ? 'Exporting...' : 'Export Video'}</span>
            </button>

            <div className="help-text">
                Add and clear point on the cutout or clear the transitions and clear edit points.
            </div>
        </div>
    );
};

export default Sidebar;
