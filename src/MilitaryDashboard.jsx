import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Video } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { motion } from 'framer-motion';
import '@fontsource/oxanium';

const data = [
  { time: '10:00', score: 1 },
  { time: '10:05', score: 2 },
  { time: '10:10', score: 1.5 },
  { time: '10:15', score: 3 },
  { time: '10:20', score: 2.2 },
];

const MilitaryDashboard = () => {
  return (
    <div className="p-6 bg-darkBg min-h-screen text-neonBlue font-oxanium">

      {/* Dashboard Title */}
      <h1 className="text-3xl font-bold text-center mb-6 text-neonBlue">
        🛰️ Military Operations Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Live Camera Feed */}
        <Card className="bg-black/30 border border-neonBlue shadow-glow rounded-2xl">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold">Live Camera Feed</h2>
              <Video />
            </div>
            <div className="bg-black rounded-xl h-64 w-full overflow-hidden">
              <video
                src="/0c0ab318-c777-450c-a69a-eb97bbe5ad1f.mp4"
                controls
                autoPlay
                muted
                loop
                className="w-full h-full rounded-xl object-cover"
              />
            </div>
          </CardContent>
        </Card>

        {/* Weapon Panel */}
        <Card className="bg-black/30 border border-neonBlue shadow-glow rounded-2xl">
          <CardContent className="p-4">
            <h2 className="text-xl font-bold mb-4">FGS21 Weapon Status</h2>
            <ul className="space-y-1 text-sm">
              <li>🔫 Type: Rifle</li>
              <li>📏 Range: 25–450m</li>
              <li>🚀 Speed: 880 m/s</li>
              <li>💥 Damage: 43</li>
              <li>🔥 DPS: 502</li>
              <li>🔄 Clip: 30 | Ammo: 5.56mm</li>
            </ul>
            <div className="mt-4 w-24 mx-auto">
              <CircularProgressbar
                value={60}
                text={`Ammo`}
                styles={buildStyles({
                  textColor: '#00f6ff',
                  pathColor: '#00f6ff',
                  trailColor: '#333',
                })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Threat Score Chart */}
        <Card className="bg-black/30 border border-neonBlue shadow-glow rounded-2xl">
          <CardContent className="p-4">
            <h2 className="text-xl font-bold mb-4">Threat Score Timeline</h2>
            <LineChart width={300} height={200} data={data}>
              <CartesianGrid stroke="#444" strokeDasharray="3 3" />
              <XAxis dataKey="time" stroke="#00f6ff" />
              <YAxis stroke="#00f6ff" />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#39ff14" strokeWidth={2} />
            </LineChart>
          </CardContent>
        </Card>

        {/* Telegram Alerts */}
        <Card className="bg-black/30 border border-neonBlue shadow-glow rounded-2xl md:col-span-3">
          <CardContent className="p-4 h-full overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Command Line Alerts</h2>
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-red-600/80 text-white p-3 rounded-xl shadow">[10:21 AM] 🚨 Threat Detected in Zone A</div>
              <div className="bg-yellow-500/80 text-white p-3 rounded-xl shadow">[10:25 AM] ⚠️ Suspicious Movement in Zone B</div>
              <div className="bg-green-600/80 text-white p-3 rounded-xl shadow">[10:30 AM] ✅ Zone C is Clear</div>
            </motion.div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default MilitaryDashboard;



// import React from "react";
// import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// import { Bell, Camera, Activity } from "lucide-react";

// const dummyGraphData = [
//   { name: "00:00", value: 5 },
//   { name: "00:10", value: 8 },
//   { name: "00:20", value: 2 },
//   { name: "00:30", value: 14 },
//   { name: "00:40", value: 6 },
//   { name: "00:50", value: 9 }
// ];

// const dummyMessages = [
//   "Motion detected at Sector 4",
//   "Camera 3 offline temporarily",
//   "Strike alert: Heat spike near Zone Delta",
//   "User Admin logged in from remote terminal",
//   "Infrared scan anomaly at 22:35"
// ];

// export default function MilitaryDashboard() {
//   return (
//     <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-4 bg-gray-900 min-h-screen text-white">
//       {/* Camera Feed Panel */}
//       <div className="bg-gray-800 rounded p-4 shadow">
//         <div className="flex items-center mb-2">
//           <Camera className="mr-2 text-green-400" />
//           <h2 className="text-xl font-bold">Live Camera Feed</h2>
//         </div>
//         <div className="bg-black h-64 flex items-center justify-center rounded">
//           <span className="text-gray-500">[ Camera Stream Placeholder ]</span>
//         </div>
//       </div>

//       {/* Activity Graph Panel */}
//       <div className="bg-gray-800 rounded p-4 shadow">
//         <div className="flex items-center mb-2">
//           <Activity className="mr-2 text-yellow-400" />
//           <h2 className="text-xl font-bold">Activity Monitoring</h2>
//         </div>
//         <ResponsiveContainer width="100%" height={250}>
//           <LineChart data={dummyGraphData}>
//             <XAxis dataKey="name" stroke="#ccc" />
//             <YAxis stroke="#ccc" />
//             <Tooltip />
//             <Line type="monotone" dataKey="value" stroke="#00ffcc" strokeWidth={2} />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Message Feed Panel */}
//       <div className="bg-gray-800 rounded p-4 shadow">
//         <div className="flex items-center mb-2">
//           <Bell className="mr-2 text-red-400" />
//           <h2 className="text-xl font-bold">Live Alerts</h2>
//         </div>
//         <div className="h-64 overflow-y-auto space-y-2">
//           {dummyMessages.map((msg, i) => (
//             <div key={i} className="bg-gray-700 p-2 rounded shadow text-sm">
//               {msg}
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
