import { phoneticEntries, songInspirations, categories, themes, genres } from "./data.js";

// 以 DOM 節點建立內容，避免將資料直接插入 HTML 字串。
const $ = (selector) => document.querySelector(selector);
const entryList = $("#entry-list");
const searchInput = $("#search-input");
const filters = $("#category-filters");
const emptyState = $("#empty-state");
const quickLookupInput = $("#quick-lookup-input");
const selectedIds = new Set();
let activeCategory = "全部";
let currentInspiration = null;
let copyResetTimer;

// 英、日語提供的是詞義對應詞及其讀法，方便跨語言對照，不代表客語發音的轉寫。
const languageReferences = {
  ngai: { english: "I /aɪ/", japanese: "わたし / watashi" },
  ngi: { english: "you /juː/", japanese: "あなた / anata" },
  he: { english: "good /ɡʊd/", japanese: "よい / yoi" },
  do: { english: "thank you /ˈθæŋk juː/", japanese: "ありがとう / arigatō" },
  tien: { english: "daybreak /ˈdeɪbreɪk/", japanese: "夜明け / yoake" },
  san: { english: "mountain /ˈmaʊntən/", japanese: "山 / yama" },
  fung: { english: "wind /wɪnd/", japanese: "風 / kaze" },
  cha: { english: "tea /tiː/", japanese: "お茶 / ocha" },
  oi: { english: "love /lʌv/", japanese: "愛 / ai" },
  sim: { english: "heart /hɑːrt/", japanese: "心 / kokoro" },
  fan: { english: "rice /raɪs/", japanese: "ご飯 / gohan" },
  tang: { english: "sweet /swiːt/", japanese: "甘い / amai" }
};

// 預先放入幾張簡單詞卡；使用者也能透過表單新增自己的對照詞卡。
const phraseNotes = [
  { hanzi: "𠊎", hakka: "ngaiˇ", mandarin: "我", english: "I", japanese: "わたし" },
  { hanzi: "你", hakka: "ngiˇ", mandarin: "你", english: "you", japanese: "あなた" },
  { hanzi: "多謝", hakka: "doˊ ciaˋ", mandarin: "謝謝", english: "thank you", japanese: "ありがとう" },
  { hanzi: "茶", hakka: "caˇ", mandarin: "茶", english: "tea", japanese: "お茶" }
];

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderFilters() {
  filters.replaceChildren();
  categories.forEach((category) => {
    const button = make("button", `filter-chip${category === activeCategory ? " active" : ""}`, category);
    button.type = "button";
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderEntries();
    });
    filters.append(button);
  });
}

function renderQuickLookup() {
  const result = $("#quick-lookup-result");
  const query = quickLookupInput.value.trim().toLocaleLowerCase();
  result.replaceChildren();

  if (!query) {
    const hint = make("p", "lookup-hint", "詞庫收錄 12 個常用詞，輸入漢字、拼音或意思就會顯示對照。");
    result.append(hint);
    const examples = make("div", "lookup-examples");
    ["茶", "𠊎", "多謝"].forEach((word) => {
      const button = make("button", "lookup-example", word);
      button.type = "button";
      button.addEventListener("click", () => {
        quickLookupInput.value = word;
        renderQuickLookup();
      });
      examples.append(button);
    });
    result.append(examples);
    return;
  }

  const exact = phoneticEntries.filter((entry) => entry.hanzi.toLocaleLowerCase() === query);
  const matches = exact.length ? exact : phoneticEntries.filter((entry) => {
    const references = languageReferences[entry.id];
    return [entry.hanzi, entry.romanization, entry.zhuyin, entry.pinyin, entry.ipa, entry.meaning, references.english, references.japanese]
      .some((value) => value.toLocaleLowerCase().includes(query));
  });
  if (!matches.length) {
    const personalMatches = phraseNotes.filter((note) => [note.hanzi, note.hakka, note.mandarin, note.english, note.japanese]
      .some((value) => value.toLocaleLowerCase().includes(query)));
    personalMatches.slice(0, 3).forEach((note) => {
      const card = make("article", "lookup-match");
      const top = make("div", "lookup-match-top");
      top.append(make("strong", "lookup-hanzi", note.hanzi), make("span", "personal-note-tag", "自建詞卡"));
      card.append(top);
      const pronunciation = make("p", "lookup-romanization", note.hakka);
      pronunciation.append(make("small", "", "客語拼音・手動輸入"));
      card.append(pronunciation);
      const comparison = make("div", "lookup-comparison");
      [["華語", note.mandarin], ["English", note.english], ["日本語", note.japanese]].forEach(([label, value]) => {
        const row = make("p", "lookup-line");
        row.append(make("span", "", label), make("strong", "", value || "—"));
        comparison.append(row);
      });
      card.append(comparison);
      result.append(card);
    });
    if (personalMatches.length) return;
    result.append(make("p", "lookup-no-match", `詞庫暫無「${quickLookupInput.value.trim()}」的拼音；可試試「茶、𠊎、多謝」，或到下方詞卡手動新增對照。`));
    return;
  }

  matches.slice(0, 3).forEach((entry) => {
    const card = make("article", "lookup-match");
    const top = make("div", "lookup-match-top");
    const title = make("strong", "lookup-hanzi", entry.hanzi);
    const dialect = make("span", "dialect-tag", entry.dialect);
    top.append(title, dialect);
    card.append(top);
    const pronunciation = make("p", "lookup-romanization", entry.romanization);
    pronunciation.append(make("small", "", "客語拼音"));
    card.append(pronunciation);
    const references = languageReferences[entry.id];
    const comparison = make("div", "lookup-comparison");
    [["釋義", entry.meaning], ["注音近似", entry.zhuyin], ["漢語拼音", entry.pinyin], ["English", references.english], ["日本語", references.japanese]].forEach(([label, value]) => {
      const row = make("p", "lookup-line");
      row.append(make("span", "", label), make("strong", "", value));
      comparison.append(row);
    });
    card.append(comparison);
    const add = make("button", "lookup-add-word", selectedIds.has(entry.id) ? "✓ 已在創作詞袋" : "+ 加入創作區");
    add.type = "button";
    add.addEventListener("click", () => {
      if (selectedIds.has(entry.id)) selectedIds.delete(entry.id);
      else selectedIds.add(entry.id);
      renderEntries();
      renderWordChips();
      renderQuickLookup();
    });
    card.append(add);
    result.append(card);
  });
}

function renderPhraseNotes() {
  const board = $("#phrase-note-list");
  board.replaceChildren();
  phraseNotes.forEach((note, index) => {
    const card = make("article", "phrase-note-card");
    const top = make("div", "phrase-note-top");
    const title = make("h4", "phrase-note-title", note.hanzi);
    const romanization = make("span", "phrase-note-hakka", note.hakka);
    top.append(title, romanization);
    card.append(top);
    const translations = make("div", "phrase-note-translations");
    [["華語", note.mandarin], ["EN", note.english], ["日本語", note.japanese]].forEach(([label, value]) => {
      const row = make("p", "phrase-translation");
      row.append(make("span", "", label), make("strong", "", value || "—"));
      translations.append(row);
    });
    card.append(translations);
    const remove = make("button", "remove-note", "×");
    remove.type = "button";
    remove.setAttribute("aria-label", `移除${note.hanzi}便利貼`);
    remove.title = "移除此便利貼";
    remove.addEventListener("click", () => {
      phraseNotes.splice(index, 1);
      renderPhraseNotes();
    });
    card.append(remove);
    board.append(card);
  });
  $("#phrase-note-count").textContent = `${phraseNotes.length} 張便利貼`;
}

$("#phrase-note-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  phraseNotes.unshift({
    hanzi: String(values.get("hanzi")).trim(),
    hakka: String(values.get("hakka")).trim(),
    mandarin: String(values.get("mandarin")).trim(),
    english: String(values.get("english")).trim(),
    japanese: String(values.get("japanese")).trim()
  });
  event.currentTarget.reset();
  renderPhraseNotes();
});

function createEntryCard(entry) {
  const card = make("article", "entry-card");
  const top = make("div", "entry-top");
  const titleWrap = make("div", "entry-title-wrap");
  titleWrap.append(make("h3", "entry-title", entry.hanzi), make("span", "dialect-tag", entry.dialect));
  top.append(titleWrap);
  card.append(top, make("p", "meaning", entry.meaning));

  const pron = make("div", "pronunciation");
  pron.append(make("span", "romanization", entry.romanization), make("small", "", "客語拼音"));
  card.append(pron);

  const multilingual = make("div", "phonetic-grid");
  const references = languageReferences[entry.id];
  [["注音近似", entry.zhuyin], ["漢語拼音", entry.pinyin], ["客語 IPA", entry.ipa], ["英語譯詞・IPA", references.english], ["日語譯詞・羅馬字", references.japanese]].forEach(([label, value]) => {
    const item = make("span");
    item.append(make("b", "", `${label} `), document.createTextNode(value));
    multilingual.append(item);
  });
  card.append(multilingual);

  const bottom = make("div", "entry-bottom");
  bottom.append(make("p", "pronunciation-note", `♪ ${entry.note}`));
  const addButton = make("button", `add-word${selectedIds.has(entry.id) ? " added" : ""}`, selectedIds.has(entry.id) ? "✓ 已加入" : "+ 加入創作區");
  addButton.type = "button";
  addButton.setAttribute("aria-pressed", String(selectedIds.has(entry.id)));
  addButton.addEventListener("click", () => {
    if (selectedIds.has(entry.id)) selectedIds.delete(entry.id);
    else selectedIds.add(entry.id);
    renderEntries();
    renderWordChips();
  });
  bottom.append(addButton);
  card.append(bottom);
  return card;
}

function renderEntries() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const results = phoneticEntries.filter((entry) => {
    const matchesCategory = activeCategory === "全部" || entry.category === activeCategory;
    const references = languageReferences[entry.id];
    const searchable = [entry.hanzi, entry.dialect, entry.romanization, entry.zhuyin, entry.pinyin, entry.ipa, references.english, references.japanese, entry.meaning, entry.note, entry.category].join(" ").toLocaleLowerCase();
    return matchesCategory && (!query || searchable.includes(query));
  });
  entryList.replaceChildren(...results.map(createEntryCard));
  $("#result-count").textContent = `${results.length} 個詞條`;
  emptyState.hidden = results.length > 0;
}

function renderWordChips() {
  const chosen = phoneticEntries.filter((entry) => selectedIds.has(entry.id));
  $("#word-hint").hidden = chosen.length > 0;
  const wrap = $("#word-chips");
  wrap.replaceChildren();
  chosen.forEach((entry) => {
    const chip = make("span", "word-chip", entry.hanzi);
    const remove = make("button", "remove-word", "×");
    remove.type = "button";
    remove.setAttribute("aria-label", `移除${entry.hanzi}`);
    remove.addEventListener("click", () => {
      selectedIds.delete(entry.id);
      renderWordChips();
      renderEntries();
    });
    chip.append(remove);
    wrap.append(chip);
  });
}

function fillSuggestions(selector, values) {
  const list = $(selector);
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    list.append(option);
  });
}

function buildInspiration() {
  const theme = $("#theme-select").value.trim() || themes[0];
  const genre = $("#genre-select").value.trim() || genres[0];
  const templateQuery = $("#template-select").value.trim();
  // 可輸入任意主題、曲風；範本欄支援完整歌名選取，也支援關鍵字搜尋。
  const exactTemplate = songInspirations.find((item) => item.title.toLocaleLowerCase() === templateQuery.toLocaleLowerCase());
  const queryTerms = templateQuery.toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const matchingTemplates = queryTerms.length
    ? songInspirations.filter((item) => queryTerms.every((term) => `${item.title} ${item.theme} ${item.genre}`.toLocaleLowerCase().includes(term)))
    : [];
  const exact = songInspirations.filter((item) => item.theme === theme && item.genre === genre);
  const themeMatches = songInspirations.filter((item) => item.theme === theme);
  const genreMatches = songInspirations.filter((item) => item.genre.toLocaleLowerCase() === genre.toLocaleLowerCase());
  const candidates = exactTemplate ? [exactTemplate]
    : matchingTemplates.length ? matchingTemplates
    : exact.length ? exact
    : themeMatches.length ? themeMatches
    : genreMatches.length ? genreMatches
    : songInspirations;
  const template = candidates[Math.floor(Math.random() * candidates.length)];
  const selected = phoneticEntries.filter((entry) => selectedIds.has(entry.id));
  const selectedWords = selected.map((entry) => entry.hanzi);
  const lyrics = selectedWords.length ? template.verse.replace("\n", `、${selectedWords.join("、")}\n`) : template.verse;
  const prompt = template.prompt.replace(/,?\s*\d+ BPM$/, "") + `, ${genre} arrangement, lyrics in Taiwanese Hakka`;
  currentInspiration = { ...template, genre, lyrics, prompt };
  $("#inspiration-theme").textContent = templateQuery ? template.theme : theme;
  $("#song-title").textContent = selectedWords.length ? `${template.title}・${selectedWords[0]}` : template.title;
  $("#mood-summary").textContent = template.mood;
  $("#lyrics-editor").value = `${lyrics}\n\n${template.chorus}`;
  $("#prompt-text").textContent = prompt;
  resetCopyButton();
}

function resetCopyButton() {
  clearTimeout(copyResetTimer);
  const button = $("#copy-button");
  button.classList.remove("copied");
  button.innerHTML = "<span>▢</span> 複製 Style Prompt";
  button.disabled = false;
}

async function copyPrompt() {
  const button = $("#copy-button");
  const text = currentInspiration?.prompt || $("#prompt-text").textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // file:// 或不安全來源可能無剪貼簿權限，退回傳統選取複製方式。
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.append(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    if (!copied) {
      button.textContent = "請手動選取 Prompt 複製";
      return;
    }
  }
  clearTimeout(copyResetTimer);
  button.classList.add("copied");
  button.innerHTML = "<span>✓</span> Prompt 已複製！";
  copyResetTimer = window.setTimeout(resetCopyButton, 2200);
}

searchInput.addEventListener("input", renderEntries);
quickLookupInput.addEventListener("input", renderQuickLookup);
$("#generate-button").addEventListener("click", () => {
  // 重新依輸入主題、曲風與範本關鍵字挑選靈感。
  $("#template-select").value = "";
  buildInspiration();
});
$("#copy-button").addEventListener("click", copyPrompt);
$("#theme-select").addEventListener("input", () => {
  $("#template-select").value = "";
  buildInspiration();
});
$("#genre-select").addEventListener("input", () => {
  $("#template-select").value = "";
  buildInspiration();
});
$("#template-select").addEventListener("input", () => {
  const query = $("#template-select").value.trim().toLocaleLowerCase();
  const template = songInspirations.find((item) => item.title.toLocaleLowerCase() === query);
  if (template) {
    $("#theme-select").value = template.theme;
    $("#genre-select").value = template.genre;
  }
  buildInspiration();
});
// 桌機使用者可用快捷鍵快速聚焦搜尋欄位。
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

fillSuggestions("#theme-options", themes);
fillSuggestions("#genre-options", genres);
fillSuggestions("#template-options", songInspirations.map((template) => template.title));
fillSuggestions("#hakka-word-options", [...new Set(phoneticEntries.map((entry) => entry.hanzi))]);
$("#theme-select").value = themes[0];
$("#genre-select").value = genres[0];
renderFilters();
renderEntries();
renderQuickLookup();
renderPhraseNotes();
renderWordChips();
buildInspiration();
