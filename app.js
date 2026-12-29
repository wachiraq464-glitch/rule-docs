const content = document.getElementById("content");
const answer = document.getElementById("answer");
const question = document.getElementById("question");

const pages = {
  home: {
    label: "OVERVIEW",
    title: "Developer Platform",
    intro: "ยินดีต้อนรับสู่เอกสารของเซิร์ฟเวอร์ ใช้เมนูเพื่ออ่านกฎ แนวทางการดูแลข้อมูล และขั้นตอนเมื่อเกิดปัญหา",
    sections: [
      { title: "เริ่มต้นใช้งาน", text: "สมาชิกทุกคนควรอ่านกฎก่อนเข้าร่วมกิจกรรมและใช้ช่องทางต่าง ๆ ของเซิร์ฟเวอร์" },
      { title: "การเปลี่ยนแปลง", text: "ทีมงานอาจปรับปรุงกฎตามความเหมาะสม โปรดตรวจสอบประกาศล่าสุดเป็นระยะ" }
    ]
  },
  rules: {
    label: "SERVER RULES",
    title: "กฎเซิร์ฟเวอร์",
    intro: "กฎเหล่านี้ใช้กับสมาชิกทุกคน เพื่อให้พื้นที่ส่วนรวมปลอดภัยและใช้งานได้อย่างเหมาะสม",
    sections: [
      { title: "กฎทั่วไป", items: ["ให้เกียรติสมาชิกทุกคน", "ห้ามสแปมหรือส่งข้อความซ้ำจนรบกวนผู้อื่น", "ห้ามก่อกวน คุกคาม หรือสร้างดราม่า", "ห้ามแอบอ้างเป็นทีมงานหรือบุคคลอื่น", "ห้ามส่งเนื้อหาทางเพศหรือเนื้อหาสำหรับผู้ใหญ่", "ปฏิบัติตามคำแนะนำของทีมงานเมื่อมีการดูแลเหตุการณ์"] },
      { title: "การโฆษณา", text: "ห้ามโฆษณาเซิร์ฟเวอร์หรือบริการอื่นโดยไม่ได้รับอนุญาตจากทีมงาน" },
      { title: "ความปลอดภัย", text: "ห้ามเผยแพร่ข้อมูลส่วนตัวของผู้อื่นโดยไม่ได้รับอนุญาต และห้ามนำข้อมูลของสมาชิกไปใช้ในทางที่ก่อให้เกิดความเสียหาย" },
      { title: "การใช้ช่องทาง", text: "เลือกใช้ห้องสนทนาให้ตรงกับหัวข้อ และหลีกเลี่ยงการส่งข้อความที่ไม่เกี่ยวข้องซ้ำ ๆ" }
    ]
  },
  penalty: {
    label: "ENFORCEMENT",
    title: "บทลงโทษ",
    intro: "ทีมงานพิจารณาจากลักษณะ ความรุนแรง และประวัติการกระทำผิด การดำเนินการอาจแตกต่างกันในแต่ละกรณี",
    sections: [
      { title: "มาตรการที่อาจใช้", items: ["Warning — แจ้งเตือน", "Timeout — จำกัดการส่งข้อความชั่วคราว", "Kick — นำออกจากเซิร์ฟเวอร์", "Ban — ระงับการเข้าร่วมเซิร์ฟเวอร์"] },
      { title: "การขอทบทวน", text: "หากคิดว่าการลงโทษไม่ถูกต้อง ให้ติดต่อทีมงานพร้อมอธิบายเหตุการณ์อย่างสุภาพ ทีมงานจะตรวจสอบตามข้อมูลที่มี" }
    ]
  },
  privacy: {
    label: "PRIVACY",
    title: "ความเป็นส่วนตัว",
    intro: "ข้อมูลของสมาชิกควรถูกใช้เท่าที่จำเป็นต่อการให้บริการและดูแลความปลอดภัยของเซิร์ฟเวอร์",
    sections: [
      { title: "วัตถุประสงค์", items: ["รักษาความปลอดภัยของชุมชน", "ตรวจสอบเหตุการณ์ที่อาจละเมิดกฎ", "ดูแลการทำงานของระบบและให้บริการสมาชิก"] },
      { title: "การปกป้องข้อมูล", text: "ห้ามเผยแพร่ข้อมูลส่วนตัวของสมาชิกโดยไม่ได้รับอนุญาต หากพบข้อมูลที่ไม่ควรถูกเผยแพร่ ให้แจ้งทีมงานเพื่อตรวจสอบ" },
      { title: "ข้อจำกัด", text: "เอกสารนี้เป็นคำอธิบายแนวทางทั่วไป หากมีการเก็บข้อมูลประเภทใดหรือระยะเวลาใดเพิ่มเติม ควรระบุให้ชัดเจนในประกาศของผู้ดูแล" }
    ]
  },
  faq: {
    label: "FREQUENT QUESTIONS",
    title: "คำถามที่พบบ่อย",
    intro: "คำตอบสั้น ๆ สำหรับคำถามที่สมาชิกถามบ่อย",
    sections: [
      { title: "โฆษณาเซิร์ฟเวอร์อื่นได้ไหม?", text: "ไม่ได้ เว้นแต่ได้รับอนุญาตจากทีมงาน" },
      { title: "ถ้าถูกลงโทษผิดต้องทำอย่างไร?", text: "ติดต่อทีมงานเพื่อขอให้ตรวจสอบ พร้อมอธิบายเหตุการณ์และข้อมูลที่เกี่ยวข้อง" },
      { title: "กฎเปลี่ยนแปลงได้ไหม?", text: "ได้ ทีมงานอาจปรับปรุงกฎตามความเหมาะสม และควรแจ้งให้สมาชิกทราบเมื่อมีการเปลี่ยนแปลง" }
    ]
  }
};

const searchIndex = [
  { title: "การโฆษณา", terms: ["โฆษณา", "โปรโมต", "advertise", "เซิร์ฟเวอร์อื่น"], text: "ห้ามโฆษณาเซิร์ฟเวอร์หรือบริการอื่นโดยไม่ได้รับอนุญาตจากทีมงาน", page: "rules" },
  { title: "การสแปม", terms: ["สแปม", "spam", "ข้อความซ้ำ"], text: "ห้ามสแปมหรือส่งข้อความซ้ำจนรบกวนผู้อื่น", page: "rules" },
  { title: "การก่อกวน", terms: ["ก่อกวน", "คุกคาม", "ดราม่า", "harass"], text: "ห้ามก่อกวน คุกคาม หรือสร้างดราม่า และควรให้เกียรติสมาชิกทุกคน", page: "rules" },
  { title: "เนื้อหาสำหรับผู้ใหญ่", terms: ["18+", "ผู้ใหญ่", "ลามก", "เนื้อหาทางเพศ"], text: "ห้ามส่งเนื้อหาทางเพศหรือเนื้อหาสำหรับผู้ใหญ่", page: "rules" },
  { title: "บทลงโทษ", terms: ["บทลงโทษ", "โดนอะไร", "warning", "timeout", "kick", "ban"], text: "มาตรการอาจประกอบด้วย Warning, Timeout, Kick หรือ Ban โดยพิจารณาจากความรุนแรงและประวัติ", page: "penalty" },
  { title: "ความเป็นส่วนตัว", terms: ["ข้อมูลส่วนตัว", "privacy", "ข้อมูล", "ส่วนตัว"], text: "ห้ามเผยแพร่ข้อมูลส่วนตัวของผู้อื่นโดยไม่ได้รับอนุญาต", page: "privacy" },
  { title: "การอุทธรณ์", terms: ["อุทธรณ์", "ลงโทษผิด", "ทบทวน", "ติดต่อทีมงาน"], text: "ติดต่อทีมงานเพื่อขอให้ตรวจสอบ พร้อมอธิบายเหตุการณ์และข้อมูลที่เกี่ยวข้อง", page: "penalty" }
];

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderPage(key) {
  const page = pages[key] || pages.home;
  const fragment = document.createDocumentFragment();
  const header = element("header", "doc-header");
  header.append(element("p", "eyebrow", page.label));
  header.append(element("h2", "", page.title));
  header.append(element("p", "", page.intro));
  fragment.append(header);

  page.sections.forEach((section, index) => {
    const row = element("section", "doc-section");
    row.append(element("span", "section-number", String(index + 1).padStart(2, "0")));
    const body = element("div");
    body.append(element("h3", "", section.title));
    if (section.text) body.append(element("p", "", section.text));
    if (section.items) {
      const list = element("ul");
      section.items.forEach(item => list.append(element("li", "", item)));
      body.append(list);
    }
    row.append(body);
    fragment.append(row);
  });

  content.replaceChildren(fragment);
  document.querySelectorAll("[data-page]").forEach(button => {
    if (button.dataset.page === key) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}

function searchDocuments(value) {
  const query = value.trim().toLocaleLowerCase("th");
  if (!query) {
    answer.textContent = "พิมพ์คำค้นก่อนเริ่มค้นหา";
    return;
  }
  const matches = searchIndex.filter(item =>
    item.terms.some(term => query.includes(term.toLocaleLowerCase("th")) || term.toLocaleLowerCase("th").includes(query))
  );
  if (!matches.length) {
    answer.textContent = "ไม่พบหัวข้อที่ตรงกัน ลองใช้คำว่า โฆษณา, สแปม, บทลงโทษ หรือความเป็นส่วนตัว";
    return;
  }

  answer.textContent = "พบ " + matches.length + " หัวข้อในเอกสาร";
  const results = element("div", "search-results");
  matches.forEach(match => {
    const result = element("article", "search-result");
    result.append(element("b", "", match.title));
    result.append(element("p", "", match.text));
    const link = element("button", "result-link", "เปิดหมวดเอกสาร");
    link.type = "button";
    link.addEventListener("click", () => {
      renderPage(match.page);
      document.getElementById("content").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    result.append(link);
    results.append(result);
  });
  content.replaceChildren(results);
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => renderPage(button.dataset.page));
});
document.getElementById("search-form").addEventListener("submit", event => {
  event.preventDefault();
  searchDocuments(question.value);
});
renderPage("home");
