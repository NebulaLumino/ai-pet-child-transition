"use client";
import { useState } from "react";
export default function Home() {
  const [form, setForm] = useState({ currentPets: "", petType: "dog", childrenAges: "", timeline: "planning", concerns: "jealousy, attention shift, safety", petBond: "very strong", parentStyle: "balanced", familyDynamic: "nuclear family" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.OPENAI_API_KEY || "";
    try {
      const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: `You are a family transition specialist and pet behavior expert. Generate a comprehensive pet-to-child transition guide and family adjustment plan for:\n\nCurrent Pets: ${form.currentPets}\nPet Type: ${form.petType}\nChildren&apos;s Ages: ${form.childrenAges}\nTimeline: ${form.timeline}\nParent Concerns: ${form.concerns}\nPet&apos;s Bond with Family: ${form.petBond}\nParenting Style: ${form.parentStyle}\nFamily Dynamic: ${form.familyDynamic}\n\nInclude:\n1. Understanding pet behavior changes when a new baby arrives\n2. Pre-baby preparation steps for pet owners\n3. Safety protocols for pet-child interactions at each stage\n4. Maintaining the pet&apos;s role and attention during transition\n5. Gradual introduction timeline (pregnancy through baby&apos;s first year)\n6. Signs of pet stress to watch for\n7. When to seek veterinary behaviorist help\n8. Teaching children to interact safely with pets\n9. Managing jealousy and attention shifts\n10. Long-term pet-child relationship building\n\nFormat as structured markdown document.` }] })
      });
      const data = await res.json();
      setOutput(data.choices?.[0]?.message?.content || "No response.");
    } catch { setOutput("Error. Please try again."); }
    setLoading(false);
  };
  const inputCls = `w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all`;
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 text-green-300 text-sm font-medium mb-4">🐾 Pet + Baby</div>
          <h1 className="text-4xl font-bold mb-3">Pet-to-Child Transition Guide</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Prepare your pet for a new baby and navigate the family adjustment with a personalized transition plan that keeps everyone — furry and human — safe and happy.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Current Pets (name, breed)</label><input className={inputCls} placeholder="e.g., Max, golden retriever" value={form.currentPets} onChange={e=>setForm({...form,currentPets:e.target.value})} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-300 mb-1">Pet Type</label><select className={inputCls} value={form.petType} onChange={e=>setForm({...form,petType:e.target.value})}><option>dog</option><option>cat</option><option>both</option><option>other</option></select></div>
              <div><label className="block text-sm font-medium text-gray-300 mb-1">Children&apos;s Ages</label><input className={inputCls} placeholder="e.g., 3, 5" value={form.childrenAges} onChange={e=>setForm({...form,childrenAges:e.target.value})} /></div>
            </div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Timeline</label><select className={inputCls} value={form.timeline} onChange={e=>setForm({...form,timeline:e.target.value})}><option>planning</option><option>pregnant</option><option>baby under 6 months</option><option>baby over 6 months</option><option>already struggling</option></select></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Pet&apos;s Bond with Family</label><select className={inputCls} value={form.petBond} onChange={e=>setForm({...form,petBond:e.target.value})}><option>very strong (sleeps with you, center of attention)</option><option>strong</option><option>moderate</option><option>anxious/nervous</option></select></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Parent Concerns</label><input className={inputCls} placeholder="e.g., jealousy, safety, attention shift" value={form.concerns} onChange={e=>setForm({...form,concerns:e.target.value})} /></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Family Dynamic</label><select className={inputCls} value={form.familyDynamic} onChange={e=>setForm({...form,familyDynamic:e.target.value})}><option>nuclear family</option><option>single parent</option><option>blended family</option><option>multigenerational household</option></select></div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all">{loading ? "Generating..." : "✨ Build Transition Plan"}</button>
          </form>
          <div className="bg-gray-900/60 rounded-2xl border border-gray-800 p-6">
            <h2 className="text-lg font-semibold mb-4 text-green-300">🐾 Family Adjustment Plan</h2>
            {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div> : <div className="text-gray-500 italic py-8 text-center">Your personalized pet-to-child transition plan will appear here.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
