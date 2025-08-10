
"use client";
import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Info } from "lucide-react";

type NIHSSOption = { label: string; value: number | null; note?: string };
type NIHSSItem = {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  options: NIHSSOption[];
};

const ITEMS: NIHSSItem[] = [
  {
    id: "1a",
    title: "1a. ระดับความรู้สึกตัว (Level of Consciousness)",
    description:
      "ประเมินภาพรวมของการตอบสนอง เรียกชื่อ/กระตุ้นด้วยเสียง/เจ็บ ปรับคะแนนตามต่ำสุดที่สังเกตได้",
    options: [
      { label: "0 = รู้สึกตัวดี ตอบสนองทันที", value: 0 },
      { label: "1 = ง่วง/ซึม แต่กระตุ้นแล้วตอบ", value: 1 },
      { label: "2 = ตอบสนองเฉพาะต่อความเจ็บปวด", value: 2 },
      { label: "3 = ไม่ตอบสนอง", value: 3 },
    ],
  },
  {
    id: "1b",
    title: "1b. ตอบคำถามพื้นฐาน (LOC Questions)",
    subtitle: "ถามเดือนปัจจุบัน และอายุ",
    description:
      "ให้ถาม 2 คำถามมาตรฐาน นับคะแนนจากจำนวนที่ตอบถูก (ห้ามใบ้/ชี้นำ)",
    options: [
      { label: "0 = ตอบถูกทั้งสอง", value: 0 },
      { label: "1 = ตอบถูกหนึ่งข้อ", value: 1 },
      { label: "2 = ตอบผิดทั้งสอง/ไม่ตอบ", value: 2 },
    ],
  },
  {
    id: "1c",
    title: "1c. ทำตามคำสั่งง่าย ๆ (LOC Commands)",
    subtitle: "เช่น ลืมตา/หลับตา บีบมือ/ปล่อยมือ",
    description:
      "ให้คำสั่งสองอย่างต่างกัน นับจำนวนที่ทำได้โดยไม่ช่วยเหลือ",
    options: [
      { label: "0 = ทำได้ทั้งสอง", value: 0 },
      { label: "1 = ทำได้อย่างใดอย่างหนึ่ง", value: 1 },
      { label: "2 = ทำไม่ได้ทั้งสอง/ไม่ร่วมมือ", value: 2 },
    ],
  },
  {
    id: "2",
    title: "2. การเคลื่อนไหวลูกตาแนวนอน (Best Gaze)",
    description:
      "ประเมินการกวาดตาแนวนอน หลีกเลี่ยงการถือของล่อ ให้ผู้ป่วยมองตามนิ้ว/ไฟฉาย",
    options: [
      { label: "0 = ปกติ", value: 0 },
      { label: "1 = ผิดปกติเล็กน้อย (paresis) มองตามได้ไม่สุด", value: 1 },
      { label: "2 = เบนตาค้าง/มองเบี่ยงชัดเจน (forced deviation)", value: 2 },
    ],
  },
  {
    id: "3",
    title: "3. ลานสายตา (Visual Fields)",
    description:
      "ทดสอบ confrontation ทั้ง 4 quadrant; ถ้าบอดสองข้างรวมถึง cortical blindness ให้ 3",
    options: [
      { label: "0 = ปกติ", value: 0 },
      { label: "1 = hemianopia บางส่วน (quadrantanopia/partial)", value: 1 },
      { label: "2 = hemianopia สมบูรณ์", value: 2 },
      { label: "3 = บอดสองข้าง/ตาบอด cortically", value: 3 },
    ],
  },
  {
    id: "4",
    title: "4. กล้ามเนื้อใบหน้า (Facial Palsy)",
    description:
      "ให้ยิ้ม/แสดงฟัน/ย่นหน้าผาก/หลับตา ประเมินอัมพาตใบหน้าซีกใดซีกหนึ่งหรือสองซีก",
    options: [
      { label: "0 = ปกติ", value: 0 },
      { label: "1 = อ่อนแรงเล็กน้อย (nasolabial flattening)", value: 1 },
      { label: "2 = อ่อนแรงบางส่วน (partial)", value: 2 },
      { label: "3 = อ่อนแรงสมบูรณ์ (complete)", value: 3 },
    ],
  },
  {
    id: "5a",
    title: "5a. กล้ามเนื้อแขนซ้าย (Motor Arm – Left)",
    description:
      "ยกแขน 90° (นั่ง) หรือ 45° (นอน) ค้าง 10 วินาที ให้คะแนนตามระดับ drift; หาก UN (เช่น ตัดแขน/ยึดข้อ) เลือก UN",
    options: [
      { label: "UN = ประเมินไม่ได้ (ตัดแขน/ยึดข้อ)", value: null, note: "ไม่นับรวมในคะแนนรวม" },
      { label: "0 = ไม่มี drift ค้างได้ครบเวลา", value: 0 },
      { label: "1 = มี drift แต่ไม่แตะเตียงภายใน 10 วินาที", value: 1 },
      { label: "2 = ต้านแรงโน้มถ่วงได้บ้าง แต่แตะเตียงก่อนเวลา", value: 2 },
      { label: "3 = ยกพ้นเตียงไม่ได้", value: 3 },
      { label: "4 = ไม่เคลื่อนไหวเลย", value: 4 },
    ],
  },
  {
    id: "5b",
    title: "5b. กล้ามเนื้อแขนขวา (Motor Arm – Right)",
    description:
      "วิธีประเมินเหมือน 5a.",
    options: [
      { label: "UN = ประเมินไม่ได้", value: null },
      { label: "0 = ไม่มี drift", value: 0 },
      { label: "1 = drift ไม่แตะเตียง", value: 1 },
      { label: "2 = แตะเตียงก่อนเวลา", value: 2 },
      { label: "3 = ยกพ้นเตียงไม่ได้", value: 3 },
      { label: "4 = ไม่เคลื่อนไหว", value: 4 },
    ],
  },
  {
    id: "6a",
    title: "6a. กล้ามเนื้อขาซ้าย (Motor Leg – Left)",
    description:
      "ยกขา 30° (นอนหงาย) ค้าง 5 วินาที",
    options: [
      { label: "UN = ประเมินไม่ได้", value: null },
      { label: "0 = ไม่มี drift", value: 0 },
      { label: "1 = drift ไม่แตะเตียงภายใน 5 วินาที", value: 1 },
      { label: "2 = แตะเตียงก่อนเวลา", value: 2 },
      { label: "3 = ยกพ้นเตียงไม่ได้", value: 3 },
      { label: "4 = ไม่เคลื่อนไหว", value: 4 },
    ],
  },
  {
    id: "6b",
    title: "6b. กล้ามเนื้อขาขวา (Motor Leg – Right)",
    description:
      "วิธีประเมินเหมือน 6a.",
    options: [
      { label: "UN = ประเมินไม่ได้", value: null },
      { label: "0 = ไม่มี drift", value: 0 },
      { label: "1 = drift ไม่แตะเตียง", value: 1 },
      { label: "2 = แตะเตียงก่อนเวลา", value: 2 },
      { label: "3 = ยกพ้นเตียงไม่ได้", value: 3 },
      { label: "4 = ไม่เคลื่อนไหว", value: 4 },
    ],
  },
  {
    id: "7",
    title: "7. การสั่นพ้อง/เสียการประสานงาน (Limb Ataxia)",
    description:
      "ทดสอบ finger–nose, heel–shin เฉพาะเมื่อผู้ป่วยยกแขน/ขาได้; อย่านับอ่อนแรงเป็น ataxia",
    options: [
      { label: "UN = ประเมินไม่ได้", value: null },
      { label: "0 = ไม่มี ataxia", value: 0 },
      { label: "1 = มีใน 1 แขน/ขา", value: 1 },
      { label: "2 = มีใน 2 ส่วนขึ้นไป", value: 2 },
    ],
  },
  {
    id: "8",
    title: "8. การรับความรู้สึก (Sensory)",
    description:
      "ทดสอบเจ็บ/สัมผัสเบา เปรียบเทียบซ้าย–ขวา",
    options: [
      { label: "0 = ปกติ", value: 0 },
      { label: "1 = ลดลงเล็กน้อยถึงปานกลาง", value: 1 },
      { label: "2 = สูญเสียมาก/ไม่รู้สึก", value: 2 },
    ],
  },
  {
    id: "9",
    title: "9. ภาษาพูด/ความเข้าใจ (Best Language – Aphasia)",
    description:
      "ใช้ภาพ/คำ/ประโยคมาตรฐาน ประเมินการตั้งชื่อ พูดตาม และความเข้าใจ",
    options: [
      { label: "0 = ปกติ", value: 0 },
      { label: "1 = บกพร่องเล็กน้อยถึงปานกลาง", value: 1 },
      { label: "2 = บกพร่องมาก", value: 2 },
      { label: "3 = เงียบ/สื่อสารไม่ได้ (global)", value: 3 },
    ],
  },
  {
    id: "10",
    title: "10. การออกเสียง (Dysarthria)",
    description:
      "ให้พูดคำที่ออกเสียงยาก ถ้าใส่ท่อ/การบาดเจ็บช่องปาก ใช้ UN",
    options: [
      { label: "UN = ประเมินไม่ได้ (เช่น intubated)", value: null },
      { label: "0 = ปกติ", value: 0 },
      { label: "1 = พูดไม่ชัดเล็กน้อย-ปานกลาง", value: 1 },
      { label: "2 = ฟังไม่รู้เรื่อง", value: 2 },
    ],
  },
  {
    id: "11",
    title: "11. Extinction/Neglect (Inattention)",
    description:
      "ทดสอบ simultaneous stimulation (สัมผัส/เห็นพร้อมกันสองข้าง)",
    options: [
      { label: "0 = ไม่มี neglect", value: 0 },
      { label: "1 = neglect บางส่วนใน modal ใด modal หนึ่ง", value: 1 },
      { label: "2 = neglect ชัดเจนหลาย modal", value: 2 },
    ],
  },
];

const SEVERITY_BANDS = [
  { min: 0, max: 0, label: "ไม่มีภาวะหลอดเลือดสมอง (0)", tone: "success" },
  { min: 1, max: 4, label: "เล็กน้อย (1–4)", tone: "secondary" },
  { min: 5, max: 15, label: "ปานกลาง (5–15)", tone: "warning" },
  { min: 16, max: 20, label: "ปานกลางถึงรุนแรง (16–20)", tone: "destructive" },
  { min: 21, max: 42, label: "รุนแรงมาก (21–42)", tone: "destructive" },
];

export default function NIHSSApp() {
  const [scores, setScores] = useState<Record<string, number | null | undefined>>({});
  const [patient, setPatient] = useState({ name: "", hn: "", datetime: "" });

  const numericTotal = useMemo(() => {
    return Object.entries(scores)
      .filter(([_, v]) => typeof v === "number")
      .reduce((acc, [_, v]) => acc + (v as number), 0);
  }, [scores]);

  const missing = useMemo(() => {
    return ITEMS.filter((it) => scores[it.id] === undefined);
  }, [scores]);

  const severity = useMemo(() => {
    for (const band of SEVERITY_BANDS) {
      if (numericTotal >= band.min && numericTotal <= band.max) return band;
    }
    return null;
  }, [numericTotal]);

  const reset = () => setScores({});

  const exportNote = () => {
    const lines: string[] = [];
    lines.push(`NIHSS รวม = ${numericTotal}`);
    if (severity) lines.push(`ความรุนแรง: ${severity.label}`);
    lines.push("");
    for (const item of ITEMS) {
      const val = scores[item.id];
      const pretty =
        val === null ? "UN" : typeof val === "number" ? String(val) : "N/A";
      lines.push(`${item.id} ${item.title.replace(/^[0-9ab.\\s]+/i, "").trim()} = ${pretty}`);
    }
    const meta: string[] = [];
    if (patient.name) meta.push(`ชื่อ: ${patient.name}`);
    if (patient.hn) meta.push(`HN: ${patient.hn}`);
    if (patient.datetime) meta.push(`เวลา: ${patient.datetime}`);
    const header = meta.length ? `ผู้ป่วย (${meta.join(" | ")})` : "ผู้ป่วย";
    const note = `${header}\\n${lines.join("\\n")}`;

    const blob = new Blob([note], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `NIHSS_${patient.name || "patient"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">NIHSS Calculator — เครื่องมือประเมินโรคหลอดเลือดสมอง</h1>
            <p className="text-slate-600">ออกแบบเพื่อ workflow ห้องฉุกเฉิน: เร็ว เป๊ะ ใช้งานหน้างานได้จริง</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div className="space-y-1">
              <Label htmlFor="pt-name">ชื่อผู้ป่วย</Label>
              <Input id="pt-name" placeholder="เช่น นาย A" value={patient.name} onChange={(e)=>setPatient(p=>({...p,name:e.target.value}))} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="pt-hn">HN/เลขบัตร</Label>
              <Input id="pt-hn" placeholder="เช่น HN12345" value={patient.hn} onChange={(e)=>setPatient(p=>({...p,hn:e.target.value}))} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="pt-dt">วัน-เวลา</Label>
              <Input id="pt-dt" placeholder="เช่น 10 ส.ค. 2568 23:00" value={patient.datetime} onChange={(e)=>setPatient(p=>({...p,datetime:e.target.value}))} />
            </div>
          </div>
        </header>

        <Card className="sticky top-2 z-10 border-slate-200/70 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-3">
              <span>สรุปคะแนน</span>
              <Popover>
                <PopoverTrigger>
                  <button aria-label="รายละเอียดการตีความคะแนน" className="inline-flex h-9 w-9 items-center justify-center rounded-xl border">
                    <Info className="h-4 w-4" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="max-w-md text-sm">
                  <p className="font-medium mb-1">การตีความโดยสังเขป</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>0: ปกติ/ไม่พบภาวะหลอดเลือดสมอง</li>
                    <li>1–4: เล็กน้อย – พิจารณา tPA/EV ตามข้อบ่งชี้และเวลา</li>
                    <li>5–15: ปานกลาง</li>
                    <li>16–20: ปานกลางถึงรุนแรง</li>
                    <li>21–42: รุนแรงมาก</li>
                  </ul>
                  <p className="text-slate-500 mt-2">*การตัดสินใจการรักษาให้ยึดตามแนวทางปฏิบัติและดุลยพินิจทางคลินิก</p>
                </PopoverContent>
              </Popover>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Badge className="text-base px-3 py-1">รวม: {numericTotal}</Badge>
            {severity && (
              <Badge variant={severity.tone as any} className="text-base px-3 py-1">{severity.label}</Badge>
            )}
            {missing.length > 0 ? (
              <span className="text-sm text-orange-600">ยังไม่ได้เลือก {missing.length} รายการ</span>
            ) : (
              <span className="text-sm text-emerald-600">ข้อมูลครบถ้วนพร้อมบันทึก</span>
            )}
            <div className="ml-auto flex gap-2">
              <Button variant="secondary" onClick={reset}>รีเซ็ต</Button>
              <Button onClick={exportNote}>ส่งออกโน้ต (TXT)</Button>
              <Button onClick={()=>window.print()} variant="outline">พิมพ์</Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-4">
          {ITEMS.map((item) => (
            <Card key={item.id} className="border-slate-200/70">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-start justify-between gap-3">
                  <div>
                    <span className="font-semibold">{item.title}</span>
                    {item.subtitle && (
                      <div className="text-slate-600 text-sm">{item.subtitle}</div>
                    )}
                  </div>
                  <Popover>
                    <PopoverTrigger>
                      <button aria-label={`อธิบาย: ${item.title}`} className="inline-flex h-9 w-9 items-center justify-center rounded-xl hover:bg-slate-100">
                        <Info className="h-4 w-4" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="max-w-xl text-sm leading-relaxed">
                      {item.description}
                    </PopoverContent>
                  </Popover>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
                  {item.options.map((opt, idx) => {
                    const current = scores[item.id];
                    const isActive = current === opt.value;
                    return (
                      <Button
                        key={idx}
                        variant={isActive ? "default" : "outline"}
                        className="justify-start h-auto py-3 whitespace-normal"
                        onClick={() => setScores((s) => ({ ...s, [item.id]: opt.value }))}
                        aria-pressed={isActive}
                      >
                        <div className="text-left">
                          <div className="font-medium">{opt.label}</div>
                          {opt.note && <div className="text-xs text-slate-600">{opt.note}</div>}
                        </div>
                      </Button>
                    );
                  })}
                </div>
                <div className="text-xs text-slate-500">
                  เลือก "UN" เมื่อประเมินไม่ได้ (ไม่รวมในคะแนนรวม)
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-slate-200/70">
          <CardHeader>
            <CardTitle>Clinical Playbook (TL;DR)</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-700 space-y-2">
            <p>
              • ใช้ NIHSS เพื่อ baseline severity และติดตาม progression ไม่ใช่ตัวตัดสินการรักษาเพียงอย่างเดียว<br/>
              • บันทึกเวลาเริ่มอาการ/พบครั้งสุดท้ายปกติ (LKW) ทุกครั้ง และทำงานเป็น one-team กับ CT/Stroke pathway
            </p>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border">
                <p className="font-medium">การแปลผลอย่างรวดเร็ว</p>
                <ul className="list-disc pl-5 space-y-1 mt-1">
                  <li>0: อาจพิจารณาสาเหตุอื่น ๆ ถ้าอาการน้อย</li>
                  <li>1–4: Minor stroke</li>
                  <li>5–15: Moderate</li>
                  <li>16–20: Moderate–Severe</li>
                  <li>21–42: Severe</li>
                </ul>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border">
                <p className="font-medium">ทิปส์คุณภาพ</p>
                <ul className="list-disc pl-5 space-y-1 mt-1">
                  <li>ให้คะแนนจากสิ่งที่สังเกตได้จริง หลีกเลี่ยงการเดา</li>
                  <li>อย่ารวมอ่อนแรงเป็น ataxia</li>
                  <li>หาก intubated ใช้ UN สำหรับ dysarthria</li>
                  <li>ใช้แบบเดิมซ้ำรูปแบบเดิมเพื่อความสม่ำเสมอ</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <footer className="text-center text-xs text-slate-500 py-6">
          © {new Date().getFullYear()} NIHSS Helper — Built for rapid, bedside decision support.
        </footer>
      </div>
    </div>
  );
}
