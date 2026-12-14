import React, { useState } from 'react';
import { X, Copy, Check, FileCode, Download, Folder } from 'lucide-react';

export default function CodeDrawer({ isOpen, onClose, appData }) {
  const [copied, setCopied] = useState(false);
  const [activeFile, setActiveFile] = useState('main.dart');

  if (!isOpen || !appData) return null;

  const files = {
    'main.dart': {
      path: 'lib/main.dart',
      content: appData.flutterCode || '// Generating Flutter Dart code...',
      language: 'dart',
    },
    'pubspec.yaml': {
      path: 'pubspec.yaml',
      content: `name: ${appData.name.toLowerCase().replace(/[^a-z0-9_]/g, '_')}
description: "${appData.tagline}"
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
`,
      language: 'yaml',
    },
    'AndroidManifest.xml': {
      path: 'android/app/src/main/AndroidManifest.xml',
      content: `<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.veyqora.ai.${appData.name.toLowerCase().replace(/[^a-z0-9_]/g, '_')}">
    <uses-permission android:name="android.permission.INTERNET"/>
    <application
        android:label="${appData.name}"
        android:name="\${applicationName}"
        android:icon="@mipmap/ic_launcher">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTop"
            android:theme="@style/LaunchTheme"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode"
            android:hardwareAccelerated="true"
            android:windowSoftInputMode="adjustResize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LAUNCHER"/>
            </intent-filter>
        </activity>
    </application>
</manifest>`,
      language: 'xml',
    },
    'backend/server.js': {
      path: 'backend/server.js',
      content: appData.backend?.['server.js'] || `// server.js for ${appData.name}\nimport express from 'express';\nconst app = express();\napp.listen(4000);`,
      language: 'javascript',
    },
    'backend/routes/api.js': {
      path: 'backend/routes/api.js',
      content: appData.backend?.['routes/api.js'] || `// routes/api.js for ${appData.name}`,
      language: 'javascript',
    },
    'backend/schema.sql': {
      path: 'backend/database/schema.sql',
      content: appData.backend?.['database/schema.sql'] || `-- SQL Schema for ${appData.name}\nCREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT);`,
      language: 'sql',
    },
    'backend/package.json': {
      path: 'backend/package.json',
      content: appData.backend?.['package.json'] || `{ "name": "backend", "type": "module" }`,
      language: 'json',
    },
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(files[activeFile].content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportZip = async () => {
    try {
      const res = await fetch('/api/export-zip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appName: appData.name,
          flutterCode: appData.flutterCode,
        }),
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${appData.name}-project.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {
      console.error('Error downloading zip:', e);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-[#0C101A] border-l border-slate-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
      {/* Drawer Header */}
      <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
        <div className="flex items-center gap-2">
          <FileCode size={18} className="text-indigo-400" />
          <h3 className="text-sm font-bold text-white">Source Code Explorer</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportZip}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <Download size={13} />
            Export ZIP
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* File Tabs */}
      <div className="px-4 py-2 border-b border-slate-800/80 bg-slate-950/40 flex items-center gap-2 overflow-x-auto text-xs">
        {Object.keys(files).map((fileKey) => (
          <button
            key={fileKey}
            onClick={() => setActiveFile(fileKey)}
            className={`px-3 py-1.5 rounded-md font-mono flex items-center gap-1.5 transition-all ${
              activeFile === fileKey
                ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <FileCode size={13} />
            {fileKey}
          </button>
        ))}
      </div>

      {/* Code Editor Body */}
      <div className="relative flex-1 p-4 overflow-hidden flex flex-col bg-[#080B11]">
        <div className="absolute top-6 right-6 z-10">
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-white text-xs font-medium border border-slate-700 flex items-center gap-1.5 shadow-lg backdrop-blur-xs transition-all"
          >
            {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
        </div>

        <pre className="flex-1 overflow-auto p-4 rounded-xl font-mono text-xs text-slate-300 leading-relaxed bg-black/40 border border-white/5 select-text scrollbar-thin">
          <code>{files[activeFile].content}</code>
        </pre>
      </div>

      {/* Drawer Footer */}
      <div className="px-5 py-3 border-t border-slate-800 bg-slate-900/40 flex items-center justify-between text-xs text-slate-400">
        <span className="font-mono text-[11px] text-slate-500">{files[activeFile].path}</span>
        <span>Ready for Android Studio & Flutter CLI</span>
      </div>
    </div>
  );
}
