const MODELS = [process.env.GEMINI_MODEL, 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-flash-latest'].filter(Boolean);

const PROMPTS = {
  match: (d) => `Bạn là AI ghép đội thi của nền tảng hustlyspace dành cho sinh viên Việt Nam.
Người dùng:
${JSON.stringify(d.me)}
Yêu cầu thêm của người dùng (có thể trống): "${d.query || ''}"
Danh sách ứng viên:
${JSON.stringify(d.candidates)}

Chấm điểm độ hợp (0-100) của từng ứng viên với người dùng để lập đội đi thi.
Nguyên tắc: ưu tiên kỹ năng BÙ TRỪ (ứng viên mạnh đúng chỗ người dùng yếu và ngược lại), không ưu tiên người giống hệt người dùng. Cộng điểm khi cùng mảng quan tâm và khi ứng viên đang tìm đúng kiểu người như người dùng. Nếu có yêu cầu thêm, ưu tiên mạnh những ứng viên đáp ứng yêu cầu đó.
Mỗi lý do viết bằng tiếng Việt, 1-2 câu, gọi người dùng là "bạn", gọi ứng viên bằng tên riêng (từ đầu tiên trong tên), nêu cụ thể kỹ năng nào bù cho kỹ năng nào.
Chỉ trả về JSON đúng dạng: {"results":[{"id":"...","score":0,"reason":"..."}]}, xếp điểm giảm dần, đủ tất cả ứng viên.`,
  case: (d) => `Bạn là AI tạo mini case cho "Team Trial" trên hustlyspace: một buổi 15 phút qua Google Meet để một nhóm sinh viên thử làm việc cùng nhau trước khi lập đội đi thi.
Mảng chung của nhóm: ${d.topic}
Thành viên: ${JSON.stringify(d.members)}

Tạo một đề case nhỏ, làm được trong 15 phút, sát mảng chung, giúp lộ ra cách nhóm chia việc và ra quyết định.
Chia cho mỗi thành viên một vai cụ thể dựa trên thế mạnh của họ (tối đa 8 từ mỗi vai).
Viết bằng tiếng Việt.
Chỉ trả về JSON đúng dạng: {"title":"đề case 1 câu","brief":"2-3 câu hướng dẫn, nói rõ bài không chấm điểm","roles":[{"id":"...","role":"..."}]}`
};

async function callGemini(prompt, key) {
  let last = '';
  for (const model of MODELS) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.6 }
      })
    });
    if (r.status === 404 || r.status === 429 || r.status >= 500) { last = `${model}: HTTP ${r.status}`; continue; }
    const j = await r.json();
    if (!r.ok) throw new Error(j.error && j.error.message ? j.error.message : `HTTP ${r.status}`);
    const text = j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts.map(p => p.text || '').join('');
    if (!text) throw new Error('empty response');
    return JSON.parse(text.replace(/^```json\s*|```$/g, '').trim());
  }
  throw new Error(last || 'no model available');
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'POST only' }); return; }
  const key = process.env.GEMINI_API_KEY;
  if (!key) { res.status(500).json({ error: 'GEMINI_API_KEY is not set' }); return; }
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const build = PROMPTS[body.task];
  if (!build) { res.status(400).json({ error: 'unknown task' }); return; }
  try {
    const out = await callGemini(build(body.data || {}), key);
    res.status(200).json(out);
  } catch (e) {
    res.status(502).json({ error: String(e.message || e) });
  }
};
