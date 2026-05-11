import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

// --- Mock Database (In-Memory) ---
const DB = {
  users: [] as any[],
  progress: [] as any[],
  modules: [
    { id: "m1", title: "اجعل الويب جميلاً 🎨", description: "أساسيات Tailwind CSS", icon: "Paintbrush", order: 1 },
    { id: "m2", title: "أحيِ الصفحة ⚡", description: "التفاعل باستخدام React Hooks", icon: "Zap", order: 2 },
    { id: "m3", title: "ابنِ الخادم 🖥️", description: "أساسيات Node.js و Express", icon: "Server", order: 3 },
    { id: "m4", title: "الذاكرة الرقمية 🗄️", description: "قواعد البيانات SQL و NoSQL", icon: "Database", order: 4 },
    { id: "m5", title: "Supabase & Firebase ☁️", description: "البنية السحابية الاحترافية", icon: "Cloud", order: 5 }
  ],
  challenges: [
    // Module 1: Tailwind CSS
    {
      id: "c1", module_id: "m1", order_index: 1, type: "code",
      title: "لون الزر", xp_reward: 25,
      description: ["زر القائمة أبيض وممل.", "استخدم كلاس Tailwind `bg-indigo-500` لجعله أزرقاً داكناً.", "واستخدم `text-white` للنص."],
      starter_code: `export default function App() {\n  return (\n    <button className="px-6 py-3 rounded-lg">\n      اضغطني\n    </button>\n  );\n}`,
      expected_output_or_logic: "bg-indigo-500 text-white",
    },
    {
      id: "c2", module_id: "m1", order_index: 2, type: "code",
      title: "الخطوط والمسافات", xp_reward: 25,
      description: ["النص صغير جداً.", "اجعله كبيراً بـ `text-2xl`.", "وعريضاً بـ `font-bold`."],
      starter_code: `export default function App() {\n  return (\n    <h1 className="text-slate-900">\n      مرحباً بالعالم\n    </h1>\n  );\n}`,
      expected_output_or_logic: "text-2xl font-bold",
    },
    // Module 2: React
    {
      id: "c3", module_id: "m2", order_index: 1, type: "code",
      title: "الحالة (State)", xp_reward: 30,
      description: ["نحتاج لتتبع عدد النقرات.", "استخدم `useState` لتعريف متغيّر `count`.", "استبدل `0` بالحالة `count`."],
      starter_code: `import { useState } from 'react';\n\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  \n  return (\n    <button onClick={() => setCount(count + 1)}>\n      النقرات: 0\n    </button>\n  );\n}`,
      expected_output_or_logic: "النقرات: {count}",
    },
    // Module 5: Supabase / Firebase
    {
      id: "c_supa_1", module_id: "m5", order_index: 1, type: "guide",
      title: "دليل Supabase الشامل 🟢", xp_reward: 50,
      description: ["تعلم كيف تبني Backend متكامل بـ Supabase في دقائق."],
      guide_content: {
        platform: "Supabase",
        steps: [
          { title: "إنشاء حساب ومشروع", content: "اذهب إلى supabase.com، اضغط Start your project. سجّل بـ GitHub وأنشئ كلمة مرور قوية لقاعدة البيانات.", image: "/screenshots/supabase/01-supabase-signup.png" },
          { title: "تمكين RLS", content: "تأكد من تفعيل Row Level Security (RLS) لحماية بياناتك. مثال: اسمح للمستخدم بقراءة بياناته فقط.", image: "/screenshots/supabase/04-supabase-rls-policy.png", code: "CREATE POLICY \"Users read own data\" ON users FOR SELECT USING (auth.uid() = id);" },
          { title: "عمليات CRUD", content: "استخدم مكتبة @supabase/supabase-js لجلب وإضافة البيانات بسهولة من React.", image: "/screenshots/supabase/06-supabase-crud-example.png", code: "const { data } = await supabase.from('users').select('*')" }
        ]
      }
    },
    {
      id: "c_fire_1", module_id: "m5", order_index: 2, type: "guide",
      title: "دليل Firebase الشامل 🔥", xp_reward: 50,
      description: ["استكشف قواعد البيانات اللحظية مع Firebase Firestore."],
      guide_content: {
        platform: "Firebase",
        steps: [
          { title: "إنشاء مشروع", content: "في console.firebase.google.com أنشئ مشروعاً جديداً. فعّل Firestore Database في وضع Production.", image: "/screenshots/firebase/01-firebase-create-project.png" },
          { title: "هيكل Firestore", content: "البيانات تحفظ في Documents داخل Collections. ميزة NoSQL تعني مرونة كاملة في الهيكل.", image: "/screenshots/firebase/04-firebase-firestore-structure.png" },
          { title: "التحديث اللحظي (Realtime)", content: "استخدم onSnapshot للاستماع لتحديثات البيانات فور حدوثها دون إعادة تحميل الصفحة.", image: "/screenshots/firebase/09-firebase-realtime-listener.png", code: "onSnapshot(doc(db, 'users', id), (snap) => { console.log(snap.data()) })" }
        ]
      }
    }
  ]
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- RESTful APIs ---

  // Auth: Signup/Login mock
  app.post("/api/auth/login", (req, res) => {
    const { email, goal, time_commitment } = req.body;
    let user = DB.users.find(u => u.email === email);
    
    if (!user) {
      // Create new user with psychological starting boost (Endowed Progress Effect)
      user = {
        id: "u_" + Math.random().toString(36).substr(2, 9),
        email,
        name: email.split('@')[0],
        xp: 50, // Starts at 50 XP
        streak: 1,
        current_level: 1,
        goal: goal || "تعلم البرمجة",
        time_commitment: time_commitment || "10 دقائق",
        created_at: new Date()
      };
      DB.users.push(user);
    }
    
    res.json({ user, token: "mock_jwt_token_" + user.id });
  });

  // Get Modules
  app.get("/api/modules", (req, res) => {
    res.json(DB.modules.sort((a, b) => a.order - b.order));
  });

  // Get Challenges per Module
  app.get("/api/challenges/:moduleId", (req, res) => {
    const challenges = DB.challenges
      .filter(c => c.module_id === req.params.moduleId)
      .sort((a, b) => a.order_index - b.order_index);
    res.json(challenges);
  });

  // Get User Progress
  app.get("/api/user/:id/progress", (req, res) => {
    const progress = DB.progress.filter(p => p.user_id === req.params.id);
    res.json({ progress, user: DB.users.find(u => u.id === req.params.id) });
  });

  // Validate Code Challenge
  app.post("/api/challenge/validate", (req, res) => {
    const { userId, challengeId, code } = req.body;
    const challenge = DB.challenges.find(c => c.id === challengeId);
    
    if (!challenge) return res.status(404).json({ error: "التحدي غير موجود" });

    // Ensure they added both requested classes for Tailwind challenge 1
    let isPassing = false;
    if (challenge.expected_output_or_logic.includes(' ')) {
      // multiple keywords to check
      const keywords = challenge.expected_output_or_logic.split(' ');
      isPassing = keywords.every(k => code.includes(k));
    } else {
      isPassing = code.includes(challenge.expected_output_or_logic);
    }

    if (isPassing) {
      let user = DB.users.find(u => u.id === userId);
      if (user) user.xp += challenge.xp_reward;
      
      if (!DB.progress.find(p => p.user_id === userId && p.challenge_id === challengeId)) {
        DB.progress.push({ user_id: userId, challenge_id: challengeId, completed: true });
      }

      res.json({ success: true, xpGained: challenge.xp_reward, totalXp: user?.xp });
    } else {
      res.json({ success: false, message: "تقريباً! راجع الكود مرة أخرى 💪" });
    }
  });

  app.post("/api/guide/complete", (req, res) => {
    const { userId, challengeId } = req.body;
    const challenge = DB.challenges.find(c => c.id === challengeId);
    let user = DB.users.find(u => u.id === userId);
    
    if (!DB.progress.find(p => p.user_id === userId && p.challenge_id === challengeId)) {
      if (user && challenge) user.xp += challenge.xp_reward;
      DB.progress.push({ user_id: userId, challenge_id: challengeId, completed: true });
    }

    res.json({ success: true, xpGained: challenge?.xp_reward, totalXp: user?.xp });
  });

  // Leaderboard
  app.get("/api/leaderboard", (req, res) => {
    const sortedUsers = [...DB.users].sort((a, b) => b.xp - a.xp).slice(0, 10);
    const fakeUsers = [
        { name: "سارة م.", xp: 1250, streak: 14, id: "f1" },
        { name: "Youssef.Dev", xp: 980, streak: 8, id: "f2" },
        { name: "Ahmed Coder", xp: 450, streak: 3, id: "f3" },
    ];
    res.json(sortedUsers.length > 0 ? sortedUsers.concat(fakeUsers).sort((a, b) => b.xp - a.xp) : fakeUsers);
  });

  // --- Vite / Static Serve ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
  });
}

startServer();
