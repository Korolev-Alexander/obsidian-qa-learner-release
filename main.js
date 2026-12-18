var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => QAndALearnerPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian13 = require("obsidian");

// i18n.ts
var currentLanguage = "ru";
function setLanguage(lang) {
  currentLanguage = lang === "en" ? "en" : "ru";
}
function getLanguage() {
  return currentLanguage;
}
function getLocale() {
  return currentLanguage === "en" ? "en-US" : "ru-RU";
}
var ru = {
  // ── main.ts ──
  "main.cmd.openSettings": "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 Q&A",
  "main.cmd.openLearner": "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Q&A Learner",
  "main.cmd.startLearning": "\u041D\u0430\u0447\u0430\u0442\u044C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",
  "main.cmd.globalStats": "\u041E\u0431\u0449\u0430\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043F\u043E \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044E",
  "main.notice.createCollectionFirst": "\u26A0\uFE0F \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445",
  "main.notice.sessionStarted": "\u{1F9E0} \u0421\u0435\u0441\u0441\u0438\u044F \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u0430",
  "main.menu.createFromFolder": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E \u0438\u0437 \u043F\u0430\u043F\u043A\u0438",
  "main.notice.collectionCreated": "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0441\u043E\u0437\u0434\u0430\u043D\u0430",
  "main.error.openPanel": "\u041E\u0448\u0438\u0431\u043A\u0430: \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C",
  "main.notice.opened": "Q&A Learner \u043E\u0442\u043A\u0440\u044B\u0442",
  "main.error.openTab": "\u041E\u0448\u0438\u0431\u043A\u0430: \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0432\u043A\u043B\u0430\u0434\u043A\u0443",
  "main.notice.openedCenter": "Q&A Learner \u043E\u0442\u043A\u0440\u044B\u0442 \u0432 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435",
  "main.error.openLearningPanel": "\u041E\u0448\u0438\u0431\u043A\u0430: \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F",
  // ── collections/CollectionView.ts ──
  "collection.viewTitle": "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 Q&A",
  "collection.activeCollection": "\u0410\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F:",
  "collection.searchPlaceholder": "\u041F\u043E\u0438\u0441\u043A \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438...",
  "collection.createCollection": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "collection.noCollections": "\u041D\u0435\u0442 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439",
  "collection.nothingFound": "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E",
  "collection.btnStats": "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",
  "collection.btnLearning": "\u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",
  "collection.btnPreview": "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440",
  "collection.notice.createCollectionFirst": "\u26A0\uFE0F \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "collection.notice.sessionStarted": "\u{1F9E0} \u0421\u0435\u0441\u0441\u0438\u044F \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u0430",
  "collection.notice.noCardsToPreview": "\u26A0\uFE0F \u041D\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430",
  "collection.error.openPreviewPanel": "\u041E\u0448\u0438\u0431\u043A\u0430: \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430",
  "collection.smartCreate": "\u0423\u043C\u043D\u043E\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
  "collection.manageCollections": "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F\u043C\u0438",
  "collection.saveCollection": "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "collection.noActiveCollection": "\u041D\u0435\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
  "collection.notice.savedCards": "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E {count} \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "collection.questionsList": "\u0421\u043F\u0438\u0441\u043E\u043A \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432",
  "collection.questionPlaceholder": "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0432\u043E\u043F\u0440\u043E\u0441...",
  "collection.addQuestion": "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441",
  "collection.questions": "\u0412\u043E\u043F\u0440\u043E\u0441\u044B",
  "collection.notice.orderSaved": "\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D",
  "collection.answerBuffer": "\u0411\u0443\u0444\u0435\u0440 \u043E\u0442\u0432\u0435\u0442\u043E\u0432",
  "collection.howToUse": "\u041A\u0430\u043A \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C",
  "collection.helpNotice": '1. \u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0444\u0430\u0439\u043B\u044B \u0432 \u0431\u0443\u0444\u0435\u0440\n2. \u0418\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u043F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435\u043C\n3. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443"',
  "collection.dropFilesHere": "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0444\u0430\u0439\u043B\u044B \u0441\u044E\u0434\u0430",
  "collection.filesInBuffer": "\u0424\u0430\u0439\u043B\u044B \u0432 \u0431\u0443\u0444\u0435\u0440\u0435",
  "collection.attachInOrder": "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443",
  "collection.noQuestionsYet": "\u0412 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432",
  "collection.dragToSort": "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0434\u043B\u044F \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438",
  "collection.answerPrefix": "\u041E\u0442\u0432\u0435\u0442: ",
  "collection.awaitingAnswer": "\u0416\u0434\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430",
  "collection.editCard": "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443",
  "collection.deleteQuestion": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441",
  "collection.noCardsYet": "\u0412 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "collection.bufferEmpty": "\u0411\u0443\u0444\u0435\u0440 \u043F\u0443\u0441\u0442. \u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0444\u0430\u0439\u043B\u044B \u0441\u044E\u0434\u0430.",
  "collection.dragToReorder": "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0434\u043B\u044F \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043F\u043E\u0440\u044F\u0434\u043A\u0430",
  "collection.removeFromBuffer": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430",
  "collection.notice.noData": "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438",
  "collection.notice.noFileParam": "\u0412 URL obsidian:// \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 file",
  "collection.notice.badObsidianUrl": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0442\u044C obsidian:// \u0441\u0441\u044B\u043B\u043A\u0443",
  "collection.notice.noFilePath": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0438\u0437\u0432\u043B\u0435\u0447\u044C \u043F\u0443\u0442\u044C \u043A \u0444\u0430\u0439\u043B\u0443",
  "collection.notice.fileNotFound": "\u0424\u0430\u0439\u043B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435: {name}",
  "collection.notice.alreadyInBuffer": "\u042D\u0442\u043E\u0442 \u0444\u0430\u0439\u043B \u0443\u0436\u0435 \u0435\u0441\u0442\u044C \u0432 \u0431\u0443\u0444\u0435\u0440\u0435",
  "collection.notice.fileAdded": '\u0424\u0430\u0439\u043B "{name}" \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0432 \u0431\u0443\u0444\u0435\u0440',
  "collection.notice.fileRemoved": '\u0424\u0430\u0439\u043B "{name}" \u0443\u0434\u0430\u043B\u0435\u043D \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430',
  "collection.notice.noEmptyQuestions": "\u041D\u0435\u0442 \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432 \u0431\u0435\u0437 \u043E\u0442\u0432\u0435\u0442\u043E\u0432",
  "collection.notice.bufferEmptyShort": "\u0411\u0443\u0444\u0435\u0440 \u043E\u0442\u0432\u0435\u0442\u043E\u0432 \u043F\u0443\u0441\u0442",
  "collection.notice.attached": "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u043E {count} \u043E\u0442\u0432\u0435\u0442\u043E\u0432",
  "collection.notice.cardUpdated": "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430",
  "collection.notice.enterQuestion": "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0432\u043E\u043F\u0440\u043E\u0441",
  "collection.notice.selectOrCreate": "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "collection.notice.questionAdded": "\u0412\u043E\u043F\u0440\u043E\u0441 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D (\u0436\u0434\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430)",
  "collection.notice.cardDeleted": "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0430",
  "collection.cardCount": "{count} \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "collection.helpTooltipTitle": "\u041A\u0430\u043A \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0431\u0443\u0444\u0435\u0440 \u043E\u0442\u0432\u0435\u0442\u043E\u0432:",
  "collection.helpTooltipStep1": '\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0444\u0430\u0439\u043B\u044B-\u043E\u0442\u0432\u0435\u0442\u044B \u0438\u0437 Obsidian \u0432 \u0437\u043E\u043D\u0443 "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0444\u0430\u0439\u043B\u044B \u0441\u044E\u0434\u0430"',
  "collection.helpTooltipStep2": "\u0424\u0430\u0439\u043B\u044B \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432 \u0431\u0443\u0444\u0435\u0440\u0435 (\u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u044B \u043A \u0432\u043E\u043F\u0440\u043E\u0441\u0430\u043C)",
  "collection.helpTooltipStep3": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0444\u0430\u0439\u043B\u043E\u0432 \u043F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435\u043C [\u2261]",
  "collection.helpTooltipStep4": '\u041D\u0430\u0436\u043C\u0438\u0442\u0435 "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443" \u0434\u043B\u044F \u0441\u0432\u044F\u0437\u044B\u0432\u0430\u043D\u0438\u044F',
  "collection.helpTooltipAttachTitle": "\u041F\u0440\u0438\u0432\u044F\u0437\u043A\u0430:",
  "collection.helpTooltipAttachText": "\u0421\u0438\u0441\u0442\u0435\u043C\u0430 \u0441\u0432\u044F\u0436\u0435\u0442 \u043F\u0435\u0440\u0432\u044B\u0439 \u0444\u0430\u0439\u043B \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430 \u0441 \u043F\u0435\u0440\u0432\u044B\u043C \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u043C \u0431\u0435\u0437 \u043E\u0442\u0432\u0435\u0442\u0430, \u0432\u0442\u043E\u0440\u043E\u0439 \u0444\u0430\u0439\u043B \u2014 \u0441\u043E \u0432\u0442\u043E\u0440\u044B\u043C \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u043C \u0438 \u0442.\u0434.",
  "collection.menu.create": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "collection.menu.rename": "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C",
  "collection.menu.delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
  "collection.createModal.title": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "collection.createModal.placeholder": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
  "collection.cancel": "\u041E\u0442\u043C\u0435\u043D\u0430",
  "collection.create": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C",
  "collection.notice.enterCollectionName": "\u26A0\uFE0F \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
  "collection.notice.collectionCreated": '\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F "{name}" \u0441\u043E\u0437\u0434\u0430\u043D\u0430',
  "collection.renameModal.title": "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "collection.rename": "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C",
  "collection.notice.enterNewName": "\u26A0\uFE0F \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u043E\u0432\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
  "collection.notice.renamed": '\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u043F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0430 \u0432 "{name}"',
  "collection.notice.renameError": "\u26A0\uFE0F \u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u044F: {error}",
  "collection.deleteModal.title": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E?",
  "collection.deleteModal.confirm": '\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E "{name}" \u0438\u0437 \u043F\u043B\u0430\u0433\u0438\u043D\u0430?',
  "collection.deleteModal.folderWarning": '\u041F\u0430\u043F\u043A\u0430 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 "{path}" \u0431\u0443\u0434\u0435\u0442 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0430 \u0432 \u043A\u043E\u0440\u0437\u0438\u043D\u0443 Obsidian \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0444\u0430\u0439\u043B\u0430\u043C\u0438 \u0432\u043D\u0443\u0442\u0440\u0438.',
  "collection.deleteModal.folderKept": '\u041F\u0430\u043F\u043A\u0430 "{path}" \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432\u043D\u0435 \u043F\u0430\u043F\u043A\u0438 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 \u0438\u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0434\u0440\u0443\u0433\u043E\u0439 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0435\u0439. \u0424\u0430\u0439\u043B\u044B \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435, \u0431\u0443\u0434\u0435\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u043F\u0438\u0441\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438.',
  "collection.delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
  "collection.notice.collectionDeleted": '\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F "{name}" \u0443\u0434\u0430\u043B\u0435\u043D\u0430',
  "collection.notice.deleteError": "\u26A0\uFE0F \u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438: {error}",
  "collection.notice.switched": "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F: {name}",
  // ── learning/LearningView.ts ──
  "learning.viewTitle": "\u0420\u0435\u0436\u0438\u043C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F",
  "learning.exit": "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0440\u0435\u0436\u0438\u043C\u0430 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F",
  "learning.showAnswer": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043E\u0442\u0432\u0435\u0442",
  "learning.hideAnswer": "\u0421\u043A\u0440\u044B\u0442\u044C \u043E\u0442\u0432\u0435\u0442",
  "learning.fullscreen": "\u041F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u043E\u0442\u0432\u0435\u0442\u0430",
  "learning.notice.fullscreenError": "\u26A0\uFE0F \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C: {error}",
  "learning.idle": "\u0421\u0435\u0441\u0441\u0438\u044F \u043D\u0435 \u043D\u0430\u0447\u0430\u0442\u0430",
  "learning.start": "\u{1F9E0} \u041D\u0430\u0447\u0430\u0442\u044C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",
  "learning.notice.noCollections": "\u26A0\uFE0F \u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E.",
  "learning.notice.noCards": "\u26A0\uFE0F \u0412 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043D\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u0434\u043B\u044F \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F",
  "learning.notice.sessionError": "\u26A0\uFE0F \u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u0441\u0435\u0441\u0441\u0438\u0438: {error}",
  "learning.error.answerFileNotFound": "\u0424\u0430\u0439\u043B \u043E\u0442\u0432\u0435\u0442\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D: {path}",
  "learning.error.answerLoad": "\u26A0\uFE0F \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442: {error}",
  "learning.error.collectionNotFound": "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0441 ID {id} \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430",
  "learning.rating.hard": "\u0421\u043B\u043E\u0436\u043D\u043E",
  "learning.rating.good": "\u041D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E",
  "learning.rating.easy": "\u041B\u0435\u0433\u043A\u043E",
  "learning.summary.title": "\u0421\u0435\u0441\u0441\u0438\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430!",
  "learning.summary.total": "\u0412\u0441\u0435\u0433\u043E \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A: {count}",
  "learning.summary.studied": "\u0418\u0437\u0443\u0447\u0435\u043D\u043E: {count}",
  "learning.summary.hard": "\u{1F534} \u0421\u043B\u043E\u0436\u043D\u043E: {count}",
  "learning.summary.good": "\u{1F7E1} \u041D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E: {count}",
  "learning.summary.easy": "\u{1F7E2} \u041B\u0435\u0433\u043A\u043E: {count}",
  "learning.summary.time": "\u23F1 \u0412\u0440\u0435\u043C\u044F: {time}",
  "learning.summary.remaining": "\u0414\u043E \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u0438\u0437\u0443\u0447\u0435\u043D\u0438\u044F \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C {count} \u043F\u043E\u0432\u0442\u043E\u0440\u043E\u0432",
  "learning.summary.newSession": "\u041D\u043E\u0432\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u044F",
  // ── learning/PreviewView.ts ──
  "preview.viewTitle": "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "preview.title": "\u{1F440} \u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "preview.noCards": "\u041D\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430",
  "preview.prev": "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430",
  "preview.hideAnswer": "\u0421\u043A\u0440\u044B\u0442\u044C \u043E\u0442\u0432\u0435\u0442",
  "preview.showAnswer": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043E\u0442\u0432\u0435\u0442",
  "preview.next": "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430",
  "preview.normalWidth": "\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0448\u0438\u0440\u0438\u043D\u0430 \u043E\u0442\u0432\u0435\u0442\u0430",
  "preview.fullscreen": "\u041F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u043E\u0442\u0432\u0435\u0442\u0430",
  "preview.question": "\u0412\u043E\u043F\u0440\u043E\u0441: ",
  "preview.answer": "\u041E\u0442\u0432\u0435\u0442: ",
  "preview.answerFileNotFound": "\u0424\u0430\u0439\u043B \u043E\u0442\u0432\u0435\u0442\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D: {path}",
  // ── learning/LearningConfigModal.ts ──
  "config.title": "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0435\u0441\u0441\u0438\u0438 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F",
  "config.collection": "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F",
  "config.collectionDesc": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E \u0434\u043B\u044F \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F",
  "config.filter": "\u0424\u0438\u043B\u044C\u0442\u0440 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "config.filterDesc": "\u041A\u0430\u043A\u0438\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432 \u0441\u0435\u0441\u0441\u0438\u044E",
  "config.filter.all": "\u0412\u0441\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
  "config.filter.new": "\u0422\u043E\u043B\u044C\u043A\u043E \u043D\u043E\u0432\u044B\u0435",
  "config.filter.due": "\u0422\u043E\u043B\u044C\u043A\u043E \u043A \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u044E",
  "config.order": "\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "config.orderDesc": "\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u043F\u043E\u043A\u0430\u0437\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "config.order.sequential": "\u041F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443",
  "config.order.random": "\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u043E",
  "config.cancel": "\u041E\u0442\u043C\u0435\u043D\u0430",
  "config.start": "\u041D\u0430\u0447\u0430\u0442\u044C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",
  // ── modals/ImportModal.ts ──
  "import.title": "\u0423\u043C\u043D\u043E\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
  "import.desc": "\u0418\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0438\u0437 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u0438\u043B\u0438 \u0446\u0435\u043B\u043E\u0439 \u043F\u0430\u043F\u043A\u0438.",
  "import.fromNote": "\u0418\u0437 \u0437\u0430\u043C\u0435\u0442\u043A\u0438",
  "import.fromNoteDesc": "\u0412\u043E\u043F\u0440\u043E\u0441\u044B \u2014 \u043F\u0443\u043D\u043A\u0442\u044B \u0441\u043F\u0438\u0441\u043A\u0430, \u043E\u0442\u0432\u0435\u0442\u044B \u2014 \u0442\u0435\u043A\u0441\u0442 \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438",
  "import.fromFolder": "\u0418\u0437 \u043F\u0430\u043F\u043A\u0438",
  "import.fromFolderDesc": "\u041A\u0430\u0436\u0434\u0430\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u0432 \u043F\u0430\u043F\u043A\u0435 \u0441\u0442\u0430\u043D\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u043E\u0439",
  "import.chooseNote": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0443",
  "import.notePlaceholder": "\u041F\u0443\u0442\u044C \u043A \u0437\u0430\u043C\u0435\u0442\u043A\u0435, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: Notes/\u0412\u043E\u043F\u0440\u043E\u0441\u044B.md",
  "import.chooseFolder": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0430\u043F\u043A\u0443",
  "import.folderPlaceholder": "\u041F\u0443\u0442\u044C \u043A \u043F\u0430\u043F\u043A\u0435, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: Notes/\u042D\u043A\u0437\u0430\u043C\u0435\u043D",
  "import.cancel": "\u041E\u0442\u043C\u0435\u043D\u0430",
  "import.importing": "\u0418\u043C\u043F\u043E\u0440\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A...",
  "import.notice.noQuestions": "\u26A0\uFE0F \u0412 \u0437\u0430\u043C\u0435\u0442\u043A\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432 (\u043D\u0443\u0436\u0435\u043D \u0441\u043F\u0438\u0441\u043E\u043A -/*/1./2. \u0438\u043B\u0438 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 ###)",
  "import.notice.noNotes": "\u26A0\uFE0F \u0412 \u043F\u0430\u043F\u043A\u0435 \u043D\u0435\u0442 markdown-\u0437\u0430\u043C\u0435\u0442\u043E\u043A",
  "import.notice.created": '\u{1F4C1} \u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F "{name}" \u0441\u043E\u0437\u0434\u0430\u043D\u0430: {count} \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A',
  "import.defaultQuestionName": "\u0412\u043E\u043F\u0440\u043E\u0441",
  // ── modals/CardEditModal.ts ──
  "cardEdit.title": "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
  "cardEdit.question": "\u0412\u043E\u043F\u0440\u043E\u0441",
  "cardEdit.questionDesc": "\u0422\u0435\u043A\u0441\u0442 \u0432\u043E\u043F\u0440\u043E\u0441\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
  "cardEdit.answerNote": "\u0417\u0430\u043C\u0435\u0442\u043A\u0430-\u043E\u0442\u0432\u0435\u0442",
  "cardEdit.answerNoteDesc": "\u041F\u0443\u0442\u044C \u043A \u0437\u0430\u043C\u0435\u0442\u043A\u0435 \u0432 Vault, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: Notes/\u041E\u0442\u0432\u0435\u0442.md",
  "cardEdit.save": "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
  "cardEdit.cancel": "\u041E\u0442\u043C\u0435\u043D\u0430",
  // ── modals/CardDeleteModal.ts ──
  "cardDelete.title": "\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
  "cardDelete.confirm": "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443?",
  "cardDelete.delete": "\u{1F5D1}\uFE0F \u0423\u0434\u0430\u043B\u0438\u0442\u044C",
  "cardDelete.cancel": "\u041E\u0442\u043C\u0435\u043D\u0430",
  // ── modals/UserReadmeModal.ts ──
  "readme.title": "\u0421\u043F\u0440\u0430\u0432\u043A\u0430 Q&A Learner",
  "readme.loading": "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430...",
  "readme.notFound": "\u0424\u0430\u0439\u043B \u0441\u043F\u0440\u0430\u0432\u043A\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D: {path}",
  "readme.error": "\u26A0\uFE0F \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0440\u0430\u0432\u043A\u0443",
  // ── statistics/GlobalStatisticsModal.ts ──
  "stats.title": "\u0412\u0430\u0448\u0430 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",
  "stats.scope.current": "\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F",
  "stats.scope.all": "\u0412\u0441\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
  "stats.scope.noActive": "\u0410\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u0430",
  "stats.scope.caption": "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F: {name}",
  "stats.clear": "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443",
  "stats.clearCurrent": "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
  "stats.export": "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Markdown",
  "stats.notice.copied": "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430 \u0432 \u0431\u0443\u0444\u0435\u0440 \u043E\u0431\u043C\u0435\u043D\u0430",
  "stats.notice.copyError": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443",
  "stats.clearConfirm.all": "\u0412\u0441\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F \u0431\u0443\u0434\u0435\u0442 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u0430: \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0432\u0441\u0435\u0445 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u043E\u0431\u043D\u0443\u043B\u0438\u0442\u0441\u044F, \u0438\u0441\u0442\u043E\u0440\u0438\u044F \u0441\u0435\u0441\u0441\u0438\u0439 \u0431\u0443\u0434\u0435\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u0430. \u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043D\u0435\u043E\u0431\u0440\u0430\u0442\u0438\u043C\u043E. \u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C?",
  "stats.clearConfirm.current": "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \xAB{name}\xBB \u0431\u0443\u0434\u0435\u0442 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u0430: \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0435\u0451 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u043E\u0431\u043D\u0443\u043B\u0438\u0442\u0441\u044F, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441\u0435\u0441\u0441\u0438\u0438 \u0431\u0443\u0434\u0443\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u044B \u0438\u0437 \u0438\u0441\u0442\u043E\u0440\u0438\u0438. \u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043D\u0435\u043E\u0431\u0440\u0430\u0442\u0438\u043C\u043E. \u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C?",
  "stats.clearConfirm.noActive": "\u0410\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u0430.",
  "stats.notice.selectActive": "\u26A0\uFE0F \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0430\u043A\u0442\u0438\u0432\u043D\u0443\u044E \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "stats.notice.cleared": "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043E\u0447\u0438\u0449\u0435\u043D\u0430",
  "stats.notice.clearedCurrent": "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0447\u0438\u0449\u0435\u043D\u0430",
  "stats.streak.label": "\u0412\u044B \u0443\u0447\u0438\u0442\u0435",
  "stats.streak.labelAlready": "\u0412\u044B \u0443\u0447\u0438\u0442\u0435 \u0443\u0436\u0435",
  "stats.streak.record": "\u{1F525} \u0420\u0435\u043A\u043E\u0440\u0434: {count} \u0434\u043D.",
  "stats.goal.label": "\u0426\u0435\u043B\u044C \u043D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F",
  "stats.goal.edit": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0446\u0435\u043B\u044C \u043D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F",
  "stats.goal.save": "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
  "stats.notice.goalRange": "\u26A0\uFE0F \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0447\u0438\u0441\u043B\u043E \u043E\u0442 1 \u0434\u043E 999",
  "stats.notice.goalSet": "\u{1F3AF} \u0426\u0435\u043B\u044C \u043D\u0430 \u0434\u0435\u043D\u044C: {count}",
  "stats.tab.7": "7 \u0434\u043D\u0435\u0439",
  "stats.tab.30": "30 \u0434\u043D\u0435\u0439",
  "stats.tab.all": "\u0412\u0441\u0451 \u0432\u0440\u0435\u043C\u044F",
  "stats.chartNote": " \u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0437\u0430 \u0434\u0435\u043D\u044C (\u0431\u0435\u0437 \u0443\u0447\u0451\u0442\u0430 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0445 \u0441\u0435\u0441\u0441\u0438\u0439)",
  "stats.detailed": "\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",
  "stats.detailedNote": " \u0422\u0435\u043A\u0443\u0449\u0435\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "stats.item.total": "\u0412\u0441\u0435\u0433\u043E \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "stats.item.new": "\u041D\u043E\u0432\u044B\u0435 (\u0441\u0442\u0430\u0442\u0443\u0441 new)",
  "stats.item.learning": "\u0412 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0435 (\u0441\u0442\u0430\u0442\u0443\u0441 learning)",
  "stats.item.review": "\u041D\u0430 \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0438 (\u0441\u0442\u0430\u0442\u0443\u0441 review)",
  "stats.item.learned": "\u0418\u0437\u0443\u0447\u0435\u043D\u043E (\u0441\u0442\u0430\u0442\u0443\u0441 learned)",
  "stats.distribution": "\u0420\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u0432:",
  "stats.collections": "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
  "stats.noActivity": "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E\u0431 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438. \u041F\u0440\u043E\u0439\u0434\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0441\u0435\u0441\u0441\u0438\u044E \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F!",
  "stats.allTimeSummary": "\u0417\u0430 \u0432\u0435\u0441\u044C \u043F\u0435\u0440\u0438\u043E\u0434: {reviewed} {reviewWord}, {learned} {learnedWord}, {new} {newWord}",
  "stats.legend.new": "\u041D\u043E\u0432\u044B\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0437\u0430 \u0434\u0435\u043D\u044C",
  "stats.legend.reviewed": "\u041F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u044F",
  "stats.legend.learned": "\u0418\u0437\u0443\u0447\u0435\u043D\u043E",
  "stats.period.allTime": "\u0412\u0441\u0451 \u0432\u0440\u0435\u043C\u044F",
  "stats.period.fromTo": "\u0421 {from} \u043F\u043E {to}",
  "stats.report.title": "# \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 Q&A Learner",
  "stats.report.titleCurrent": " (\u0442\u0435\u043A\u0443\u0449\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F)",
  "stats.report.date": "**\u0414\u0430\u0442\u0430:** {date}",
  "stats.report.total": "**\u0412\u0441\u0435\u0433\u043E \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A:** {count}",
  "stats.report.due": "**\u041A \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u044E:** {count}",
  "stats.report.learned": "**\u0418\u0437\u0443\u0447\u0435\u043D\u043E:** {count}",
  "stats.report.reviews": "**\u0412\u0441\u0435\u0433\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0439:** {count}",
  "stats.report.byCollections": "## \u041F\u043E \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F\u043C",
  "stats.report.collectionLine": "- **{name}:** {count} \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A ({due} \u043A \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u044E)",
  "stats.report.footer": "*\u0421\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u043F\u043B\u0430\u0433\u0438\u043D\u043E\u043C Q&A Learner \u0434\u043B\u044F Obsidian*",
  "stats.clearConfirm.cancel": "\u041E\u0442\u043C\u0435\u043D\u0430",
  "stats.clearConfirm.confirm": "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C",
  "stats.day.one": "\u0434\u0435\u043D\u044C",
  "stats.day.few": "\u0434\u043D\u044F",
  "stats.day.many": "\u0434\u043D\u0435\u0439",
  "stats.plural.review.one": "\u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435",
  "stats.plural.review.few": "\u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u044F",
  "stats.plural.review.many": "\u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0439",
  "stats.plural.learned.one": "\u0438\u0437\u0443\u0447\u0435\u043D\u0430",
  "stats.plural.learned.few": "\u0438\u0437\u0443\u0447\u0435\u043D\u044B",
  "stats.plural.learned.many": "\u0438\u0437\u0443\u0447\u0435\u043D\u043E",
  "stats.plural.newcard.one": "\u043D\u043E\u0432\u0430\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430",
  "stats.plural.newcard.few": "\u043D\u043E\u0432\u044B\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
  "stats.plural.newcard.many": "\u043D\u043E\u0432\u044B\u0445 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  // ── statistics/Charts.ts ──
  "charts.noData": "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0437\u0430 \u044D\u0442\u043E\u0442 \u043F\u0435\u0440\u0438\u043E\u0434",
  "charts.noCards": "\u041D\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "charts.status.new": "\u041D\u043E\u0432\u044B\u0435",
  "charts.status.learning": "\u0412 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0435",
  "charts.status.review": "\u041D\u0430 \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0438",
  "charts.status.learned": "\u0418\u0437\u0443\u0447\u0435\u043D\u043E",
  // ── settings/settings.ts ──
  "settings.title": "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 Q&A Learner",
  "settings.help": "\u0421\u043F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E \u043F\u043B\u0430\u0433\u0438\u043D\u0443",
  "settings.language.name": "\u042F\u0437\u044B\u043A \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430",
  "settings.language.desc": "\u042F\u0437\u044B\u043A \u0432\u0441\u0435\u0445 \u043D\u0430\u0434\u043F\u0438\u0441\u0435\u0439 \u043F\u043B\u0430\u0433\u0438\u043D\u0430",
  "settings.language.ru": "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
  "settings.language.en": "English",
  "settings.folder.name": "\u041F\u0430\u043F\u043A\u0430 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
  "settings.folder.desc": "\u041F\u0443\u0442\u044C \u0434\u043B\u044F \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435",
  "settings.browse": "\u041E\u0431\u0437\u043E\u0440",
  "settings.dailyGoal.name": "\u0414\u043D\u0435\u0432\u043D\u0430\u044F \u0446\u0435\u043B\u044C",
  "settings.dailyGoal.desc": "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u0434\u043B\u044F \u0438\u0437\u0443\u0447\u0435\u043D\u0438\u044F \u0432 \u0434\u0435\u043D\u044C (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: 10)",
  "settings.learningMode": "\u0420\u0435\u0436\u0438\u043C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F",
  "settings.acrylic.name": "\u0410\u043A\u0440\u0438\u043B\u043E\u0432\u044B\u0439 \u0444\u043E\u043D \u043F\u0430\u043D\u0435\u043B\u0438 \u043E\u0446\u0435\u043D\u043A\u0438",
  "settings.acrylic.desc": "\u0420\u0430\u0437\u043C\u044B\u0442\u044B\u0439 \u043F\u043E\u043B\u0443\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439 \u0444\u043E\u043D \u0437\u0430 \u043A\u043D\u043E\u043F\u043A\u0430\u043C\u0438 \u043E\u0446\u0435\u043D\u043A\u0438 (\u0421\u043B\u043E\u0436\u043D\u043E/\u041D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E/\u041B\u0435\u0433\u043A\u043E)",
  "settings.opacity.name": "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u0438 \u043E\u0446\u0435\u043D\u043A\u0438",
  "settings.opacity.desc": "0% \u2014 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439 \u0444\u043E\u043D, 100% \u2014 \u043D\u0435\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439 (\u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u043F\u0440\u0438 \u0432\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u043E\u043C \u0430\u043A\u0440\u0438\u043B\u043E\u0432\u043E\u043C \u0444\u043E\u043D\u0435)",
  "settings.colorScheme.name": "\u0426\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u043A\u043D\u043E\u043F\u043E\u043A \u043E\u0446\u0435\u043D\u043A\u0438",
  "settings.colorScheme.desc": "\u041D\u0435\u043E\u043D \u2014 \u0446\u0432\u0435\u0442\u043D\u043E\u0435 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 (\u043A\u0440\u0430\u0441\u043D\u044B\u0439/\u0436\u0451\u043B\u0442\u044B\u0439/\u0437\u0435\u043B\u0451\u043D\u044B\u0439), \u043C\u043E\u043D\u043E\u0445\u0440\u043E\u043C \u2014 \u043E\u0442\u0442\u0435\u043D\u043A\u0438 \u0441\u0435\u0440\u043E\u0433\u043E",
  "settings.colorScheme.neon": "\u041D\u0435\u043E\u043D",
  "settings.colorScheme.mono": "\u041C\u043E\u043D\u043E\u0445\u0440\u043E\u043C",
  "settings.timerNeon.name": "\u0426\u0432\u0435\u0442 \u043D\u0435\u043E\u043D\u0430 \u0442\u0430\u0439\u043C\u0435\u0440\u0430",
  "settings.timerNeon.desc": "\u0426\u0432\u0435\u0442 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u0442\u0430\u0439\u043C\u0435\u0440\u0430 \u0441\u0435\u0441\u0441\u0438\u0438 \u0432 HUD (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u044B\u0439 \u0446\u0432\u0435\u0442 \u0442\u0435\u043C\u044B)",
  "settings.eyeNeon.name": "\u0426\u0432\u0435\u0442 \u043D\u0435\u043E\u043D\u0430 \u043A\u043D\u043E\u043F\u043A\u0438-\u0433\u043B\u0430\u0437\u0430",
  "settings.eyeNeon.desc": "\u0426\u0432\u0435\u0442 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u043A\u043D\u043E\u043F\u043A\u0438 \xAB\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043E\u0442\u0432\u0435\u0442\xBB (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u044B\u0439 \u0446\u0432\u0435\u0442 \u0442\u0435\u043C\u044B)",
  "settings.goalNeon.name": "\u0426\u0432\u0435\u0442 \u043D\u0435\u043E\u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0446\u0435\u043B\u0438",
  "settings.goalNeon.desc": "\u0426\u0432\u0435\u0442 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u0440\u0430\u043C\u043A\u0438 \u0438 \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440\u0430 \u0446\u0435\u043B\u0438 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u044B\u0439 \u0446\u0432\u0435\u0442 \u0442\u0435\u043C\u044B)",
  "settings.scopeNeon.name": "\u0426\u0432\u0435\u0442 \u043D\u0435\u043E\u043D\u0430 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438",
  "settings.scopeNeon.desc": "\u0426\u0432\u0435\u0442 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u043A\u043D\u043E\u043F\u043A\u0438 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044F (\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F / \u0412\u0441\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438)",
  "settings.previewNeon.name": "\u0426\u0432\u0435\u0442 \u043D\u0435\u043E\u043D\u0430 \u0440\u0435\u0436\u0438\u043C\u0430 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430",
  "settings.previewNeon.desc": "\u0426\u0432\u0435\u0442 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u043A\u043D\u043E\u043F\u043E\u043A \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u0438 \u0438 \u0433\u043B\u0430\u0437\u0430 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u044B\u0439 \u0446\u0432\u0435\u0442 \u0442\u0435\u043C\u044B)",
  "settings.mainNeon.name": "\u0426\u0432\u0435\u0442 \u043D\u0435\u043E\u043D\u0430 \u043A\u043D\u043E\u043F\u043E\u043A \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u043E\u043A\u043D\u0430",
  "settings.mainNeon.desc": "\u0426\u0432\u0435\u0442 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u043A\u043D\u043E\u043F\u043E\u043A \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 / \u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435 / \u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 / \u041C\u0435\u043D\u044E \u0432 \u043E\u043A\u043D\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u044B\u0439 \u0446\u0432\u0435\u0442 \u0442\u0435\u043C\u044B)",
  "settings.ribbonNeon.name": "\u0426\u0432\u0435\u0442 \u043D\u0435\u043E\u043D\u0430 \u0438\u043A\u043E\u043D\u043A\u0438 \u043D\u0430 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438",
  "settings.ribbonNeon.desc": "\u0426\u0432\u0435\u0442 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F ribbon-\u0438\u043A\u043E\u043D\u043A\u0438 Q&A Learner (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u044B\u0439 \u0446\u0432\u0435\u0442 \u0442\u0435\u043C\u044B)",
  "settings.previewBehavior.name": "\u041F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u043A\u043D\u043E\u043F\u043A\u0438 \xAB\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043E\u0442\u0432\u0435\u0442\xBB",
  "settings.previewBehavior.desc": "\u041A\u0430\u043A \u043A\u043D\u043E\u043F\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043F\u0440\u0438 \u043F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0438 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430",
  "settings.previewBehavior.toggle": "\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0439 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
  "settings.previewBehavior.persistent": "\u0424\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",
  "settings.hotkey.name": "\u0413\u043E\u0440\u044F\u0447\u0430\u044F \u043A\u043B\u0430\u0432\u0438\u0448\u0430 \u043F\u043E\u043A\u0430\u0437\u0430 \u043E\u0442\u0432\u0435\u0442\u0430",
  "settings.hotkey.desc": "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0432 \u043F\u043E\u043B\u0435, \u0437\u0430\u0442\u0435\u043C \u0437\u0430\u0434\u0430\u0439\u0442\u0435 \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435. \u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: \u0421\u0442\u0440\u0435\u043B\u043A\u0430 \u0432\u0432\u0435\u0440\u0445",
  "settings.hotkey.placeholder": "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435...",
  "settings.hotkey.reset": "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043D\u0430 \u0441\u0442\u0440\u0435\u043B\u043A\u0443 \u0432\u0432\u0435\u0440\u0445",
  "settings.hotkey.space": "\u041F\u0440\u043E\u0431\u0435\u043B",
  "settings.ratingKeys.name": "\u041A\u043B\u0430\u0432\u0438\u0448\u0438 \u043E\u0446\u0435\u043D\u043A\u0438 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
  "settings.ratingKeys.desc": "\u041E\u0446\u0435\u043D\u043A\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F: \u0421\u043B\u043E\u0436\u043D\u043E / \u041D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E / \u041B\u0435\u0433\u043A\u043E",
  "settings.ratingKeys.arrows": "\u0421\u0442\u0440\u0435\u043B\u043E\u0447\u043A\u0438 (\u2190, \u2193, \u2192)",
  "settings.ratingKeys.asd": "ASD (A, S, D)",
  "settings.ratingKeys.custom": "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0435",
  "settings.ratingKeys.disabled": "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C",
  "settings.customKey.name": "\u041A\u043B\u0430\u0432\u0438\u0448\u0430 \xAB{name}\xBB",
  "settings.customKey.desc": "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0443 \u0432 \u043F\u043E\u043B\u0435 \u0434\u043B\u044F \u0437\u0430\u043F\u0438\u0441\u0438",
  "settings.customKey.placeholder": "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0443...",
  "settings.fullscreenApi.name": "\u041F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u043E\u0442\u0432\u0435\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 Fullscreen API",
  "settings.fullscreenApi.desc": "\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E \u2014 \u043A\u043D\u043E\u043F\u043A\u0430 \u26F6 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0448\u0438\u0440\u0438\u043D\u0443 \u043E\u0442\u0432\u0435\u0442\u0430 (\u043E\u0431\u044B\u0447\u043D\u0430\u044F \u2194 \u0432\u0441\u044F \u0448\u0438\u0440\u0438\u043D\u0430 \u043E\u043A\u043D\u0430). \u0412\u043A\u043B\u044E\u0447\u0435\u043D\u043E \u2014 \u043A\u043D\u043E\u043F\u043A\u0430 \u0440\u0430\u0437\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u0440\u0435\u0436\u0438\u043C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D",
  "settings.chartGlow": "\u041D\u0435\u043E\u043D\u043E\u0432\u043E\u0435 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C",
  "settings.glowIntensity.name": "\u0418\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u043D\u0435\u043E\u043D\u043E\u0432\u043E\u0433\u043E \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C",
  "settings.glowIntensity.desc": "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u0441\u0442\u043E\u043B\u0431\u0446\u043E\u0432 \u0438 \u0441\u0435\u043A\u0442\u043E\u0440\u043E\u0432: 0% \u2014 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E, 100% \u2014 \u043C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 50%)",
  "settings.glowRadius.name": "\u0420\u0430\u0434\u0438\u0443\u0441 \u043D\u0435\u043E\u043D\u043E\u0432\u043E\u0433\u043E \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C",
  "settings.glowRadius.desc": "\u0420\u0430\u0434\u0438\u0443\u0441 \u0440\u0430\u0437\u043C\u044B\u0442\u0438\u044F \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u0432 \u043F\u0438\u043A\u0441\u0435\u043B\u044F\u0445: 0px \u2014 \u0431\u0435\u0437 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F, 20px \u2014 \u043C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 10px)",
  "settings.createCollection.name": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "settings.createCollection.desc": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
  "settings.createCollection.placeholder": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
  "settings.create": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C",
  "settings.existingCollections": "\u0421\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
  "settings.noCollections": "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439",
  "settings.export.name": "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432\u0441\u0435\u0445 \u0434\u0430\u043D\u043D\u044B\u0445",
  "settings.export.desc": "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u043B\u0430\u0433\u0438\u043D\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 JSON (\u0434\u043B\u044F \u043E\u0442\u043B\u0430\u0434\u043A\u0438)",
  "settings.export.button": "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 JSON",
  "settings.openCollection": "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "settings.deleteCollection": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",
  "settings.deleteModal.title": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E?",
  "settings.deleteModal.confirm": '\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E "{name}" \u0438\u0437 \u043F\u043B\u0430\u0433\u0438\u043D\u0430?',
  "settings.deleteModal.folderWarning": '\u041F\u0430\u043F\u043A\u0430 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 "{path}" \u0431\u0443\u0434\u0435\u0442 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0430 \u0432 \u043A\u043E\u0440\u0437\u0438\u043D\u0443 Obsidian \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0444\u0430\u0439\u043B\u0430\u043C\u0438 \u0432\u043D\u0443\u0442\u0440\u0438.',
  "settings.deleteModal.folderKept": '\u041F\u0430\u043F\u043A\u0430 "{path}" \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432\u043D\u0435 \u043F\u0430\u043F\u043A\u0438 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 \u0438\u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0434\u0440\u0443\u0433\u043E\u0439 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0435\u0439. \u0424\u0430\u0439\u043B\u044B \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435, \u0431\u0443\u0434\u0435\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u043F\u0438\u0441\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438.',
  "settings.cancel": "\u041E\u0442\u043C\u0435\u043D\u0430",
  "settings.delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
  "settings.notice.deleted": '\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F "{name}" \u0443\u0434\u0430\u043B\u0435\u043D\u0430',
  "settings.notice.deleteError": "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438: {error}",
  // ── data/DataManager.ts ──
  "data.notice.removedInvalid": "\u0423\u0434\u0430\u043B\u0435\u043D\u043E {count} \u043D\u0435\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439",
  "data.error.emptyName": "\u0418\u043C\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043F\u0443\u0441\u0442\u044B\u043C",
  "data.error.invalidName": "\u0418\u043C\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u044B",
  "data.error.rootFolder": "\u041D\u0435\u043B\u044C\u0437\u044F \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E \u043F\u0440\u044F\u043C\u043E \u0432 \u043A\u043E\u0440\u043D\u0435 \u043F\u0430\u043F\u043A\u0438 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439",
  "data.error.duplicateCollection": '\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F "{name}" \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442',
  "data.error.collectionNotFound": "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430",
  "data.error.pathExists": '\u041F\u0430\u043F\u043A\u0430 "{path}" \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442',
  // ── Дополнительные строки после исправлений ──
  "import.errorTitle": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
  "cardEdit.error.emptyQuestion": "\u0412\u043E\u043F\u0440\u043E\u0441 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043F\u0443\u0441\u0442\u044B\u043C",
  "cardEdit.error.answerNotFound": "\u0417\u0430\u043C\u0435\u0442\u043A\u0430-\u043E\u0442\u0432\u0435\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430: {path}",
  "cardEdit.error.save": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443: {error}",
  "stats.notice.clearError": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443: {error}"
};
var en = {
  // ── main.ts ──
  "main.cmd.openSettings": "Open Q&A settings",
  "main.cmd.openLearner": "Open Q&A Learner",
  "main.cmd.startLearning": "Start learning",
  "main.cmd.globalStats": "Learning statistics",
  "main.notice.createCollectionFirst": "\u26A0\uFE0F Create a collection in settings first",
  "main.notice.sessionStarted": "\u{1F9E0} Learning session started",
  "main.menu.createFromFolder": "Create collection from folder",
  "main.notice.collectionCreated": "Collection created",
  "main.error.openPanel": "Error: could not open the panel",
  "main.notice.opened": "Q&A Learner opened",
  "main.error.openTab": "Error: could not open the tab",
  "main.notice.openedCenter": "Q&A Learner opened in a central tab",
  "main.error.openLearningPanel": "Error: could not open the learning panel",
  // ── collections/CollectionView.ts ──
  "collection.viewTitle": "Q&A Collections",
  "collection.activeCollection": "Active collection:",
  "collection.searchPlaceholder": "Search collection...",
  "collection.createCollection": "Create collection",
  "collection.noCollections": "No collections",
  "collection.nothingFound": "Nothing found",
  "collection.btnStats": "Statistics",
  "collection.btnLearning": "Learning",
  "collection.btnPreview": "Preview",
  "collection.notice.createCollectionFirst": "\u26A0\uFE0F Create a collection first",
  "collection.notice.sessionStarted": "\u{1F9E0} Learning session started",
  "collection.notice.noCardsToPreview": "\u26A0\uFE0F No cards to preview",
  "collection.error.openPreviewPanel": "Error: could not open the preview panel",
  "collection.smartCreate": "Smart collection creation",
  "collection.manageCollections": "Manage collections",
  "collection.saveCollection": "Save collection",
  "collection.noActiveCollection": "No active collection",
  "collection.notice.savedCards": "Saved {count} cards",
  "collection.questionsList": "Questions",
  "collection.questionPlaceholder": "Enter a question...",
  "collection.addQuestion": "Add question",
  "collection.questions": "Questions",
  "collection.notice.orderSaved": "Question order saved",
  "collection.answerBuffer": "Answer buffer",
  "collection.howToUse": "How to use",
  "collection.helpNotice": '1. Drag files into the buffer\n2. Reorder them by dragging\n3. Click "Attach in order"',
  "collection.dropFilesHere": "Drag files here",
  "collection.filesInBuffer": "Files in buffer",
  "collection.attachInOrder": "Attach in order",
  "collection.noQuestionsYet": "No questions in the collection yet",
  "collection.dragToSort": "Drag to reorder",
  "collection.answerPrefix": "Answer: ",
  "collection.awaitingAnswer": "Awaiting answer",
  "collection.editCard": "Edit card",
  "collection.deleteQuestion": "Delete question",
  "collection.noCardsYet": "No cards in the collection yet",
  "collection.bufferEmpty": "Buffer is empty. Drag files here.",
  "collection.dragToReorder": "Drag to reorder",
  "collection.removeFromBuffer": "Remove from buffer",
  "collection.notice.noData": "No data to process",
  "collection.notice.noFileParam": "The obsidian:// URL has no file parameter",
  "collection.notice.badObsidianUrl": "Could not parse the obsidian:// link",
  "collection.notice.noFilePath": "Could not extract the file path",
  "collection.notice.fileNotFound": "File not found in the vault: {name}",
  "collection.notice.alreadyInBuffer": "This file is already in the buffer",
  "collection.notice.fileAdded": 'File "{name}" added to the buffer',
  "collection.notice.fileRemoved": 'File "{name}" removed from the buffer',
  "collection.notice.noEmptyQuestions": "No questions without answers",
  "collection.notice.bufferEmptyShort": "The answer buffer is empty",
  "collection.notice.attached": "Attached {count} answers",
  "collection.notice.cardUpdated": "Card updated",
  "collection.notice.enterQuestion": "Enter a question",
  "collection.notice.selectOrCreate": "Select or create a collection first",
  "collection.notice.questionAdded": "Question added (awaiting answer)",
  "collection.notice.cardDeleted": "Card deleted",
  "collection.cardCount": "{count} cards",
  "collection.helpTooltipTitle": "How to use the answer buffer:",
  "collection.helpTooltipStep1": 'Drag answer files from Obsidian into the "Drag files here" area',
  "collection.helpTooltipStep2": "The files appear in the buffer (not yet linked to questions)",
  "collection.helpTooltipStep3": "Reorder the files by dragging [\u2261]",
  "collection.helpTooltipStep4": 'Click "Attach in order" to link them',
  "collection.helpTooltipAttachTitle": "Attaching:",
  "collection.helpTooltipAttachText": "The system links the first file in the buffer to the first question without an answer, the second file to the second question, and so on.",
  "collection.menu.create": "Create collection",
  "collection.menu.rename": "Rename",
  "collection.menu.delete": "Delete",
  "collection.createModal.title": "Create collection",
  "collection.createModal.placeholder": "Collection name",
  "collection.cancel": "Cancel",
  "collection.create": "Create",
  "collection.notice.enterCollectionName": "\u26A0\uFE0F Enter a collection name",
  "collection.notice.collectionCreated": 'Collection "{name}" created',
  "collection.renameModal.title": "Rename collection",
  "collection.rename": "Rename",
  "collection.notice.enterNewName": "\u26A0\uFE0F Enter a new name",
  "collection.notice.renamed": 'Collection renamed to "{name}"',
  "collection.notice.renameError": "\u26A0\uFE0F Rename error: {error}",
  "collection.deleteModal.title": "Delete collection?",
  "collection.deleteModal.confirm": 'Are you sure you want to remove the collection "{name}" from the plugin?',
  "collection.deleteModal.folderWarning": 'The collection folder "{path}" will be moved to the Obsidian trash together with its files.',
  "collection.deleteModal.folderKept": 'The folder "{path}" is outside the collections folder or is used by another collection. Its files will stay; only the collection record will be removed.',
  "collection.delete": "Delete",
  "collection.notice.collectionDeleted": 'Collection "{name}" deleted',
  "collection.notice.deleteError": "\u26A0\uFE0F Delete error: {error}",
  "collection.notice.switched": "Collection: {name}",
  // ── learning/LearningView.ts ──
  "learning.viewTitle": "Learning mode",
  "learning.exit": "Exit learning mode",
  "learning.showAnswer": "Show answer",
  "learning.hideAnswer": "Hide answer",
  "learning.fullscreen": "Fullscreen answer mode",
  "learning.notice.fullscreenError": "\u26A0\uFE0F Could not toggle fullscreen mode: {error}",
  "learning.idle": "Session not started",
  "learning.start": "\u{1F9E0} Start learning",
  "learning.notice.noCollections": "\u26A0\uFE0F No collections available. Create a collection first.",
  "learning.notice.noCards": "\u26A0\uFE0F The selected collection has no cards to study",
  "learning.notice.sessionError": "\u26A0\uFE0F Session start error: {error}",
  "learning.error.answerFileNotFound": "Answer file not found: {path}",
  "learning.error.answerLoad": "\u26A0\uFE0F Could not load the answer: {error}",
  "learning.error.collectionNotFound": "Collection with ID {id} not found",
  "learning.rating.hard": "Hard",
  "learning.rating.good": "Good",
  "learning.rating.easy": "Easy",
  "learning.summary.title": "Session complete!",
  "learning.summary.total": "Total cards: {count}",
  "learning.summary.studied": "Studied: {count}",
  "learning.summary.hard": "\u{1F534} Hard: {count}",
  "learning.summary.good": "\u{1F7E1} Good: {count}",
  "learning.summary.easy": "\u{1F7E2} Easy: {count}",
  "learning.summary.time": "\u23F1 Time: {time}",
  "learning.summary.remaining": "{count} repetitions left until fully learned",
  "learning.summary.newSession": "New session",
  // ── learning/PreviewView.ts ──
  "preview.viewTitle": "Card preview",
  "preview.title": "\u{1F440} Card preview",
  "preview.noCards": "No cards to preview",
  "preview.prev": "Previous card",
  "preview.hideAnswer": "Hide answer",
  "preview.showAnswer": "Show answer",
  "preview.next": "Next card",
  "preview.normalWidth": "Normal answer width",
  "preview.fullscreen": "Fullscreen answer mode",
  "preview.question": "Question: ",
  "preview.answer": "Answer: ",
  "preview.answerFileNotFound": "Answer file not found: {path}",
  // ── learning/LearningConfigModal.ts ──
  "config.title": "Learning session setup",
  "config.collection": "Collection",
  "config.collectionDesc": "Choose a collection to study",
  "config.filter": "Card filter",
  "config.filterDesc": "Which cards to include in the session",
  "config.filter.all": "All cards",
  "config.filter.new": "New only",
  "config.filter.due": "Due only",
  "config.order": "Card order",
  "config.orderDesc": "Order in which cards are shown",
  "config.order.sequential": "Sequential",
  "config.order.random": "Random",
  "config.cancel": "Cancel",
  "config.start": "Start learning",
  // ── modals/ImportModal.ts ──
  "import.title": "Smart collection creation",
  "import.desc": "Import cards from existing notes or an entire folder.",
  "import.fromNote": "From note",
  "import.fromNoteDesc": "Questions are list items, answers are the text between them",
  "import.fromFolder": "From folder",
  "import.fromFolderDesc": "Each note in the folder becomes a card",
  "import.chooseNote": "Choose a note",
  "import.notePlaceholder": "Note path, e.g. Notes/Questions.md",
  "import.chooseFolder": "Choose a folder",
  "import.folderPlaceholder": "Folder path, e.g. Notes/Exam",
  "import.cancel": "Cancel",
  "import.importing": "Importing cards...",
  "import.notice.noQuestions": "\u26A0\uFE0F No questions found in the note (use a -/*/1./2. list or ### headings)",
  "import.notice.noNotes": "\u26A0\uFE0F No markdown notes in the folder",
  "import.notice.created": '\u{1F4C1} Collection "{name}" created: {count} cards',
  "import.defaultQuestionName": "Question",
  // ── modals/CardEditModal.ts ──
  "cardEdit.title": "Edit card",
  "cardEdit.question": "Question",
  "cardEdit.questionDesc": "Card question text",
  "cardEdit.answerNote": "Answer note",
  "cardEdit.answerNoteDesc": "Path to the note in the vault, e.g. Notes/Answer.md",
  "cardEdit.save": "Save",
  "cardEdit.cancel": "Cancel",
  // ── modals/CardDeleteModal.ts ──
  "cardDelete.title": "Delete card",
  "cardDelete.confirm": "Are you sure you want to delete this card?",
  "cardDelete.delete": "\u{1F5D1}\uFE0F Delete",
  "cardDelete.cancel": "Cancel",
  // ── modals/UserReadmeModal.ts ──
  "readme.title": "Q&A Learner help",
  "readme.loading": "Loading...",
  "readme.notFound": "Help file not found: {path}",
  "readme.error": "\u26A0\uFE0F Could not load the help",
  // ── statistics/GlobalStatisticsModal.ts ──
  "stats.title": "Your statistics",
  "stats.scope.current": "Current collection",
  "stats.scope.all": "All collections",
  "stats.scope.noActive": "No active collection selected",
  "stats.scope.caption": "Collection: {name}",
  "stats.clear": "Clear statistics",
  "stats.clearCurrent": "Clear current collection statistics",
  "stats.export": "Export to Markdown",
  "stats.notice.copied": "Statistics copied to clipboard",
  "stats.notice.copyError": "Could not copy statistics",
  "stats.clearConfirm.all": "All learning statistics will be reset: progress of all cards will be cleared and session history deleted. This action cannot be undone. Continue?",
  "stats.clearConfirm.current": 'Statistics for the collection "{name}" will be reset: card progress will be cleared and related sessions removed from history. This action cannot be undone. Continue?',
  "stats.clearConfirm.noActive": "No active collection selected.",
  "stats.notice.selectActive": "\u26A0\uFE0F Select an active collection first",
  "stats.notice.cleared": "Statistics cleared",
  "stats.notice.clearedCurrent": "Collection statistics cleared",
  "stats.streak.label": "Your streak",
  "stats.streak.labelAlready": "Your streak",
  "stats.streak.record": "\u{1F525} Record: {count} days",
  "stats.goal.label": "Today's goal",
  "stats.goal.edit": "Edit today's goal",
  "stats.goal.save": "Save",
  "stats.notice.goalRange": "\u26A0\uFE0F Enter a number from 1 to 999",
  "stats.notice.goalSet": "\u{1F3AF} Daily goal: {count}",
  "stats.tab.7": "7 days",
  "stats.tab.30": "30 days",
  "stats.tab.all": "All time",
  "stats.chartNote": " Unique cards per day (repeated sessions not counted)",
  "stats.detailed": "Detailed statistics",
  "stats.detailedNote": " Current state of cards",
  "stats.item.total": "Total cards",
  "stats.item.new": "New (status new)",
  "stats.item.learning": "In progress (status learning)",
  "stats.item.review": "In review (status review)",
  "stats.item.learned": "Learned (status learned)",
  "stats.distribution": "Status distribution:",
  "stats.collections": "Collections",
  "stats.noActivity": "No activity data. Complete at least one learning session!",
  "stats.allTimeSummary": "For the entire period: {reviewed} {reviewWord}, {learned} {learnedWord}, {new} {newWord}",
  "stats.legend.new": "New cards per day",
  "stats.legend.reviewed": "Repetitions",
  "stats.legend.learned": "Learned",
  "stats.period.allTime": "All time",
  "stats.period.fromTo": "From {from} to {to}",
  "stats.report.title": "# Q&A Learner statistics",
  "stats.report.titleCurrent": " (current collection)",
  "stats.report.date": "**Date:** {date}",
  "stats.report.total": "**Total cards:** {count}",
  "stats.report.due": "**Due:** {count}",
  "stats.report.learned": "**Learned:** {count}",
  "stats.report.reviews": "**Total repetitions:** {count}",
  "stats.report.byCollections": "## By collection",
  "stats.report.collectionLine": "- **{name}:** {count} cards ({due} due)",
  "stats.report.footer": "*Generated by the Q&A Learner plugin for Obsidian*",
  "stats.clearConfirm.cancel": "Cancel",
  "stats.clearConfirm.confirm": "Clear",
  "stats.day.one": "day",
  "stats.day.few": "days",
  "stats.day.many": "days",
  "stats.plural.review.one": "repetition",
  "stats.plural.review.few": "repetitions",
  "stats.plural.review.many": "repetitions",
  "stats.plural.learned.one": "learned",
  "stats.plural.learned.few": "learned",
  "stats.plural.learned.many": "learned",
  "stats.plural.newcard.one": "new card",
  "stats.plural.newcard.few": "new cards",
  "stats.plural.newcard.many": "new cards",
  // ── statistics/Charts.ts ──
  "charts.noData": "No data for this period",
  "charts.noCards": "No cards",
  "charts.status.new": "New",
  "charts.status.learning": "In progress",
  "charts.status.review": "In review",
  "charts.status.learned": "Learned",
  // ── settings/settings.ts ──
  "settings.title": "Q&A Learner settings",
  "settings.help": "Plugin help",
  "settings.language.name": "Interface language",
  "settings.language.desc": "Language of all plugin labels",
  "settings.language.ru": "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
  "settings.language.en": "English",
  "settings.folder.name": "Default collections folder",
  "settings.folder.desc": "Path where collections are stored in the vault",
  "settings.browse": "Browse",
  "settings.dailyGoal.name": "Daily goal",
  "settings.dailyGoal.desc": "Number of cards to study per day (default: 10)",
  "settings.learningMode": "Learning mode",
  "settings.acrylic.name": "Acrylic background of the rating panel",
  "settings.acrylic.desc": "Blurred translucent background behind the rating buttons (Hard/Good/Easy)",
  "settings.opacity.name": "Rating panel opacity",
  "settings.opacity.desc": "0% \u2014 fully transparent, 100% \u2014 opaque (applies when the acrylic background is on)",
  "settings.colorScheme.name": "Rating buttons color scheme",
  "settings.colorScheme.desc": "Neon \u2014 colored glow (red/yellow/green), monochrome \u2014 shades of gray",
  "settings.colorScheme.neon": "Neon",
  "settings.colorScheme.mono": "Monochrome",
  "settings.timerNeon.name": "Timer neon color",
  "settings.timerNeon.desc": "Glow color of the session timer in the HUD (default: theme accent color)",
  "settings.eyeNeon.name": "Eye button neon color",
  "settings.eyeNeon.desc": 'Glow color of the "Show answer" button (default: theme accent color)',
  "settings.goalNeon.name": "Goal card neon color",
  "settings.goalNeon.desc": "Glow color of the goal card border and indicator (default: theme accent color)",
  "settings.scopeNeon.name": "Statistics toggle neon color",
  "settings.scopeNeon.desc": "Glow color of the active toggle button (Current collection / All collections)",
  "settings.previewNeon.name": "Preview mode neon color",
  "settings.previewNeon.desc": "Glow color of the navigation and eye buttons in card preview (default: theme accent color)",
  "settings.mainNeon.name": "Main window buttons neon color",
  "settings.mainNeon.desc": "Glow color of the Statistics / Learning / Preview / Menu buttons in the collections window (default: theme accent color)",
  "settings.ribbonNeon.name": "Sidebar icon neon color",
  "settings.ribbonNeon.desc": "Glow color of the Q&A Learner ribbon icon (default: theme accent color)",
  "settings.previewBehavior.name": '"Show answer" button behavior',
  "settings.previewBehavior.desc": "How the button behaves when flipping cards in preview mode",
  "settings.previewBehavior.toggle": "Toggle for each card",
  "settings.previewBehavior.persistent": "Persistent state",
  "settings.hotkey.name": "Show answer hotkey",
  "settings.hotkey.desc": "Click the field, then press a combination. Default: Arrow Up",
  "settings.hotkey.placeholder": "Press a combination...",
  "settings.hotkey.reset": "Reset to Arrow Up",
  "settings.hotkey.space": "Space",
  "settings.ratingKeys.name": "Card rating keys",
  "settings.ratingKeys.desc": "Rate cards from the keyboard in learning mode: Hard / Good / Easy",
  "settings.ratingKeys.arrows": "Arrows (\u2190, \u2193, \u2192)",
  "settings.ratingKeys.asd": "ASD (A, S, D)",
  "settings.ratingKeys.custom": "Custom",
  "settings.ratingKeys.disabled": "Disabled",
  "settings.customKey.name": '"{name}" key',
  "settings.customKey.desc": "Press a key in the field to record it",
  "settings.customKey.placeholder": "Press a key...",
  "settings.fullscreenApi.name": "Fullscreen answer mode via Fullscreen API",
  "settings.fullscreenApi.desc": "Off \u2014 the \u26F6 button toggles answer width (normal \u2194 full window width). On \u2014 the button expands learning mode to fullscreen",
  "settings.chartGlow": "Chart neon glow",
  "settings.glowIntensity.name": "Chart neon glow intensity",
  "settings.glowIntensity.desc": "Glow opacity of bars and slices: 0% \u2014 glow off, 100% \u2014 maximum (default 50%)",
  "settings.glowRadius.name": "Chart neon glow radius",
  "settings.glowRadius.desc": "Glow blur radius in pixels: 0px \u2014 no glow, 20px \u2014 maximum (default 10px)",
  "settings.createCollection.name": "Create a new collection",
  "settings.createCollection.desc": "Create a new card collection",
  "settings.createCollection.placeholder": "Collection name",
  "settings.create": "Create",
  "settings.existingCollections": "Existing collections",
  "settings.noCollections": "No collections yet",
  "settings.export.name": "Export all data",
  "settings.export.desc": "Download plugin settings as JSON (for debugging)",
  "settings.export.button": "Export to JSON",
  "settings.openCollection": "Open collection",
  "settings.deleteCollection": "Delete collection",
  "settings.deleteModal.title": "Delete collection?",
  "settings.deleteModal.confirm": 'Are you sure you want to remove the collection "{name}" from the plugin?',
  "settings.deleteModal.folderWarning": 'The collection folder "{path}" will be moved to the Obsidian trash together with its files.',
  "settings.deleteModal.folderKept": 'The folder "{path}" is outside the collections folder or is used by another collection. Its files will stay; only the collection record will be removed.',
  "settings.cancel": "Cancel",
  "settings.delete": "Delete",
  "settings.notice.deleted": 'Collection "{name}" removed',
  "settings.notice.deleteError": "Delete error: {error}",
  // ── data/DataManager.ts ──
  "data.notice.removedInvalid": "Removed {count} non-existent collections",
  "data.error.emptyName": "Collection name cannot be empty",
  "data.error.invalidName": "Collection name contains invalid characters",
  "data.error.rootFolder": "A collection cannot be created directly in the collections root",
  "data.error.duplicateCollection": 'Collection "{name}" already exists',
  "data.error.collectionNotFound": "Collection not found",
  "data.error.pathExists": 'Folder "{path}" already exists',
  // ── Additional strings after fixes ──
  "import.errorTitle": "Import failed",
  "cardEdit.error.emptyQuestion": "Question cannot be empty",
  "cardEdit.error.answerNotFound": "Answer note not found: {path}",
  "cardEdit.error.save": "Could not save the card: {error}",
  "stats.notice.clearError": "Could not clear statistics: {error}"
};
function t(key, params) {
  var _a, _b;
  const dict = currentLanguage === "en" ? en : ru;
  let str = (_b = (_a = dict[key]) != null ? _a : ru[key]) != null ? _b : key;
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      str = str.split(`{${name}}`).join(String(value));
    }
  }
  return str;
}
function plural(key, count) {
  if (currentLanguage === "en") {
    return t(count === 1 ? `${key}.one` : `${key}.many`);
  }
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return t(`${key}.one`);
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return t(`${key}.few`);
  return t(`${key}.many`);
}

// events.ts
var LANGUAGE_CHANGED = "qa-learner:language-changed";
var CHARTS_REDRAW = "qa-learner:charts-redraw";
var DAILY_GOAL_CHANGED = "qa-learner:daily-goal-changed";
function emitAppEvent(app, name) {
  var _a, _b;
  window.dispatchEvent(new CustomEvent(name));
  (_b = (_a = app.workspace) == null ? void 0 : _a.trigger) == null ? void 0 : _b.call(_a, name);
}
function onAppEvent(app, name, callback) {
  var _a, _b;
  let scheduled = false;
  const handler = () => {
    if (scheduled) return;
    scheduled = true;
    window.setTimeout(() => {
      scheduled = false;
      callback();
    }, 0);
  };
  window.addEventListener(name, handler);
  (_b = (_a = app.workspace) == null ? void 0 : _a.on) == null ? void 0 : _b.call(_a, name, handler);
  return () => {
    var _a2, _b2;
    window.removeEventListener(name, handler);
    (_b2 = (_a2 = app.workspace) == null ? void 0 : _a2.off) == null ? void 0 : _b2.call(_a2, name, handler);
  };
}

// data/DataManager.ts
var import_obsidian = require("obsidian");

// utils.ts
function formatLocalDate(date = /* @__PURE__ */ new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function parseLocalDate(dateKey) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}
function addLocalDays(dateKey, days) {
  var _a;
  const date = (_a = parseLocalDate(dateKey)) != null ? _a : /* @__PURE__ */ new Date();
  date.setDate(date.getDate() + days);
  return formatLocalDate(date);
}
function daysBetweenLocalDates(fromKey, toKey) {
  const from = parseLocalDate(fromKey);
  const to = parseLocalDate(toKey);
  if (!from || !to) return NaN;
  const fromUtc = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const toUtc = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((toUtc - fromUtc) / (24 * 60 * 60 * 1e3));
}
function sanitizeFileName(name, maxLength = 80) {
  let safe = name.replace(/[\\/:*?"<>|#^\[\]\x00-\x1f]/g, "_").replace(/\s+/g, " ").trim().replace(/[. ]+$/g, "");
  if (!safe || safe === "." || safe === "..") return "";
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i.test(safe)) {
    safe = `_${safe}`;
  }
  return safe.slice(0, maxLength).trim().replace(/[. ]+$/g, "");
}

// data/DataManager.ts
var DataManager = class {
  constructor(plugin, storage) {
    this.plugin = plugin;
    this.storage = storage;
    this.settings = {
      collections: [],
      sessionHistory: [],
      defaultCollectionFolder: "Collections",
      activeCollectionId: null
    };
  }
  // ==========================================================================
  // Инициализация
  // ==========================================================================
  /**
   * Загружает данные из хранилища плагина и восстанавливает целостность состояния.
   * При первом запуске инициализирует настройки значениями по умолчанию,
   * чтобы плагин работал без предварительно сохранённого data.json.
   * @returns Promise, который разрешается после загрузки и валидации данных
   */
  async load() {
    const savedData = await this.plugin.loadData();
    const defaults = {
      collections: [],
      sessionHistory: [],
      defaultCollectionFolder: "Collections",
      activeCollectionId: null
    };
    if (!savedData || typeof savedData !== "object") {
      this.settings = defaults;
      await this.save();
      return;
    }
    const saved = savedData;
    this.settings = {
      ...defaults,
      ...saved,
      collections: Array.isArray(saved.collections) ? saved.collections : [],
      sessionHistory: Array.isArray(saved.sessionHistory) ? saved.sessionHistory : []
    };
    this.settings.collections = this.settings.collections.filter((collection) => !!collection && typeof collection === "object").map((collection) => ({
      ...collection,
      cards: Array.isArray(collection.cards) ? collection.cards : [],
      pendingAnswerFiles: Array.isArray(collection.pendingAnswerFiles) ? collection.pendingAnswerFiles : []
    }));
    if (this.settings.activeCollectionId && !this.settings.collections.some((c) => c.id === this.settings.activeCollectionId)) {
      this.settings.activeCollectionId = null;
    }
  }
  /** Возвращает общий объект настроек (тот же, что использует вкладка настроек). */
  getSettings() {
    return this.settings;
  }
  /**
   * Сохраняет текущее состояние настроек в data.json.
   * Вызывается после каждого мутационного действия, чтобы данные
   * не терялись при перезагрузке Obsidian.
   * @returns Promise, который разрешается после записи данных на диск
   */
  async save() {
    await this.plugin.saveData(this.settings);
  }
  /**
   * Подменяет внутренний объект настроек внешней ссылкой.
   * Нужен, чтобы DataManager и вкладка настроек работали с ОДНИМ объектом:
   * иначе save() из DataManager затирает изменения настроек (например,
   * learningUi с горячими клавишами), сделанные через plugin.saveSettings().
   * @param settings - общий объект настроек плагина
   */
  syncSettings(settings) {
    this.settings = settings;
  }
  // ==========================================================================
  // Коллекции
  // ==========================================================================
  /**
   * Создаёт новую коллекцию вместе с папкой в Vault.
   * Папка создаётся заранее, чтобы создание карточки сразу получило
   * существующую папку для заметок-ответов.
   * @param name - имя коллекции (используется также как имя папки в Vault)
   * @param folderPath - опциональный путь к существующей папке в Vault;
   *   если не задан, используется `${defaultCollectionFolder}/${name}`
   * @returns Promise, который разрешается созданным объектом Collection
   */
  async createCollection(name, folderPath) {
    const displayName = name.trim();
    if (!displayName) {
      throw new Error(t("data.error.emptyName"));
    }
    const safeFolderName = sanitizeFileName(displayName);
    if (!safeFolderName) {
      throw new Error(t("data.error.invalidName"));
    }
    const root = (0, import_obsidian.normalizePath)(this.settings.defaultCollectionFolder || "Collections");
    const path = folderPath ? (0, import_obsidian.normalizePath)(folderPath) : (0, import_obsidian.normalizePath)(`${root}/${safeFolderName}`);
    if (path === root) {
      throw new Error(t("data.error.rootFolder"));
    }
    if (this.settings.collections.some((c) => (0, import_obsidian.normalizePath)(c.folderPath) === path)) {
      throw new Error(t("data.error.duplicateCollection", { name: displayName }));
    }
    const id = this.generateId();
    await this.storage.ensureFolderExists(path);
    const collection = {
      id,
      name: displayName,
      folderPath: path,
      cards: [],
      pendingAnswerFiles: [],
      created: Date.now()
    };
    this.settings.collections.push(collection);
    await this.save();
    return collection;
  }
  /**
   * Возвращает коллекцию по ID
   */
  getCollection(id) {
    return this.settings.collections.find((c) => c.id === id);
  }
  /**
   * Возвращает все коллекции
   */
  getAllCollections() {
    return this.settings.collections;
  }
  /**
   * Устанавливает активную коллекцию.
   * @param collectionId - ID коллекции или null для сброса активной коллекции
   */
  async setActiveCollection(collectionId) {
    if (this.settings.activeCollectionId === collectionId) return;
    this.settings.activeCollectionId = collectionId;
    await this.save();
  }
  /**
   * Возвращает активную коллекцию
   */
  getActiveCollection() {
    if (!this.settings.activeCollectionId) {
      return this.settings.collections[0] || void 0;
    }
    return this.settings.collections.find((c) => c.id === this.settings.activeCollectionId);
  }
  /**
   * Удаляет коллекцию из списка по её ID.
   * Папка в Vault не затрагивается — удаляется только запись в данных плагина.
   * @param id - идентификатор удаляемой коллекции
   * @returns Promise, который разрешается после сохранения изменений
   */
  async deleteCollection(id) {
    const index = this.settings.collections.findIndex((c) => c.id === id);
    if (index !== -1) {
      this.settings.collections.splice(index, 1);
      if (this.settings.activeCollectionId === id) {
        this.settings.activeCollectionId = null;
      }
      this.settings.sessionHistory = this.settings.sessionHistory.filter((record) => {
        var _a;
        if (record.collectionId === id) return false;
        if ((_a = record.collectionIds) == null ? void 0 : _a.includes(id)) {
          record.collectionIds = record.collectionIds.filter((collectionId) => collectionId !== id);
          return record.collectionIds.length > 0;
        }
        return true;
      });
      await this.save();
    }
  }
  /**
   * Обновляет коллекцию
   */
  async updateCollection(updated) {
    const index = this.settings.collections.findIndex((c) => c.id === updated.id);
    if (index !== -1) {
      this.settings.collections[index] = updated;
      await this.save();
    }
  }
  /**
   * Внутренний корень папки коллекций.
   */
  getCollectionFolderRoot() {
    return (0, import_obsidian.normalizePath)(this.settings.defaultCollectionFolder || "Collections");
  }
  /**
   * Можно ли безопасно отправить папку коллекции в корзину Obsidian:
   * папка должна лежать внутри корня коллекций, не совпадать с ним
   * и не использоваться другой коллекцией.
   */
  canTrashCollectionFolder(collection) {
    const root = this.getCollectionFolderRoot();
    const folder = (0, import_obsidian.normalizePath)(collection.folderPath);
    if (!folder || folder === root || !folder.startsWith(root + "/")) return false;
    return !this.settings.collections.some(
      (c) => c.id !== collection.id && (0, import_obsidian.normalizePath)(c.folderPath) === folder
    );
  }
  /**
   * Удаляет коллекцию, а её папку (если это безопасно) отправляет
   * в корзину Obsidian. Возвращает признак того, что папка была перемещена
   * в корзину. Папки вне папки коллекций и общие папки не трогаются.
   */
  async deleteCollectionWithFolder(id) {
    const collection = this.getCollection(id);
    if (!collection) return "removed";
    let trashed = false;
    if (this.canTrashCollectionFolder(collection)) {
      const folder = this.plugin.app.vault.getAbstractFileByPath(
        (0, import_obsidian.normalizePath)(collection.folderPath)
      );
      if (folder instanceof import_obsidian.TFolder) {
        await this.plugin.app.vault.trash(folder, true);
        trashed = true;
      }
    }
    await this.deleteCollection(id);
    return trashed ? "trashed" : "removed";
  }
  /**
   * Переименовывает коллекцию и её папку, а также обновляет пути
   * к заметкам-ответам у всех карточек и в буферах.
   * При ошибке откатывает переименование папки и состояние данных.
   */
  async renameCollection(id, newName) {
    var _a, _b;
    const collection = this.getCollection(id);
    if (!collection) {
      throw new Error(t("data.error.collectionNotFound"));
    }
    const displayName = newName.trim();
    if (!displayName) {
      throw new Error(t("data.error.emptyName"));
    }
    const safeName = sanitizeFileName(displayName);
    if (!safeName) {
      throw new Error(t("data.error.invalidName"));
    }
    const oldPath = (0, import_obsidian.normalizePath)(collection.folderPath);
    const parent = oldPath.includes("/") ? oldPath.slice(0, oldPath.lastIndexOf("/")) : "";
    const newPath = (0, import_obsidian.normalizePath)(parent ? `${parent}/${safeName}` : safeName);
    if (this.settings.collections.some(
      (c) => c.id !== id && (0, import_obsidian.normalizePath)(c.folderPath) === newPath
    )) {
      throw new Error(t("data.error.duplicateCollection", { name: displayName }));
    }
    const snapshot = JSON.parse(JSON.stringify(this.settings.collections));
    const oldPrefix = `${oldPath}/`;
    const newPrefix = `${newPath}/`;
    try {
      if (oldPath !== newPath) {
        const target = this.plugin.app.vault.getAbstractFileByPath(newPath);
        if (target) {
          throw new Error(t("data.error.pathExists", { path: newPath }));
        }
        const folder = this.plugin.app.vault.getAbstractFileByPath(oldPath);
        if (folder instanceof import_obsidian.TFolder) {
          await this.plugin.app.fileManager.renameFile(folder, newPath);
        }
        for (const col of this.settings.collections) {
          for (const card of col.cards) {
            if ((_a = card.answerNotePath) == null ? void 0 : _a.startsWith(oldPrefix)) {
              card.answerNotePath = newPrefix + card.answerNotePath.slice(oldPrefix.length);
            }
          }
          for (const pending of (_b = col.pendingAnswerFiles) != null ? _b : []) {
            if (pending.path.startsWith(oldPrefix)) {
              pending.path = newPrefix + pending.path.slice(oldPrefix.length);
            }
          }
        }
      }
      collection.name = displayName;
      collection.folderPath = newPath;
      await this.save();
    } catch (error) {
      this.settings.collections = snapshot;
      if (oldPath !== newPath) {
        const movedFolder = this.plugin.app.vault.getAbstractFileByPath(newPath);
        const oldFolder = this.plugin.app.vault.getAbstractFileByPath(oldPath);
        if (movedFolder instanceof import_obsidian.TFolder && !oldFolder) {
          try {
            await this.plugin.app.fileManager.renameFile(movedFolder, oldPath);
          } catch (rollbackError) {
            console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0430\u0442\u0438\u0442\u044C \u043F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0430\u043F\u043A\u0438:", rollbackError);
          }
        }
      }
      throw error;
    }
  }
  // ==========================================================================
  // Карточки
  // ==========================================================================
  /**
   * Добавляет новую карточку в коллекцию с начальной статистикой.
   * Карточка сразу получает статус 'new' и нулевой интервал,
   * чтобы попасть в ближайшую сессию обучения.
   * @param collectionId - идентификатор коллекции, в которую добавляется карточка
   * @param question - текст вопроса карточки
   * @param answerNotePath - путь к заметке-ответу внутри Vault
   * @returns Promise, который разрешается созданным объектом Flashcard
   * @throws Error, если коллекция с указанным ID не найдена
   */
  async addCardToCollection(collectionId, question, answerNotePath) {
    const collection = this.getCollection(collectionId);
    if (!collection) {
      throw new Error(`Collection ${collectionId} not found`);
    }
    const card = {
      id: this.generateId(),
      question,
      answerNotePath,
      created: Date.now(),
      stats: this.getDefaultStats()
    };
    collection.cards.push(card);
    await this.save();
    return card;
  }
  /**
   * Обновляет карточку
   */
  async updateCard(collectionId, cardId, updates) {
    const collection = this.getCollection(collectionId);
    if (!collection) return;
    const cardIndex = collection.cards.findIndex((c) => c.id === cardId);
    if (cardIndex !== -1) {
      collection.cards[cardIndex] = { ...collection.cards[cardIndex], ...updates };
      await this.save();
    }
  }
  /**
   * Удаляет карточку из коллекции по её ID.
   * Метод-аналог запрошенного deleteCard: в кодовой базе он называется removeCard.
   * @param collectionId - идентификатор коллекции, содержащей карточку
   * @param cardId - идентификатор удаляемой карточки
   * @returns Promise, который разрешается после сохранения изменений
   */
  async removeCard(collectionId, cardId) {
    const collection = this.getCollection(collectionId);
    if (!collection) return;
    const cardIndex = collection.cards.findIndex((c) => c.id === cardId);
    if (cardIndex !== -1) {
      collection.cards.splice(cardIndex, 1);
      await this.save();
    }
  }
  /**
   * Возвращает статистику карточки
   */
  getCardStatistics(cardId) {
    for (const collection of this.settings.collections) {
      const card = collection.cards.find((c) => c.id === cardId);
      if (card) {
        return card.stats;
      }
    }
    return void 0;
  }
  // ==========================================================================
  // Статистика обучения
  // ==========================================================================
  /**
   * Заменяет статистику карточки новой (результат оценки в сессии обучения).
   * Ищет карточку по всем коллекциям, так как ID карточки глобально уникален.
   * @param cardId - идентификатор карточки, чья статистика обновляется
   * @param newStats - новый объект CardStatistics (интервал, easeFactor, dueDate и т.д.)
   * @returns Promise, который разрешается после сохранения изменений
   */
  async updateCardStats(cardId, newStats) {
    for (const collection of this.settings.collections) {
      const card = collection.cards.find((c) => c.id === cardId);
      if (card) {
        card.stats = newStats;
        await this.save();
        return;
      }
    }
  }
  /**
   * Логирует сессию обучения как запись «день + коллекция».
   * Храним ID карточек, чтобы повторные сессии в тот же день
   * не задваивали счётчики, а разные коллекции не смешивались.
   */
  async logSession(collectionId, reviewedCardIds, learnedCardIds) {
    var _a, _b;
    const today = formatLocalDate();
    let record = this.settings.sessionHistory.find(
      (r) => r.date === today && r.collectionId === collectionId
    );
    if (!record) {
      record = {
        date: today,
        collectionId,
        cardsReviewed: 0,
        cardsLearned: 0,
        reviewedCardIds: [],
        learnedCardIds: [],
        collectionIds: [collectionId]
      };
      this.settings.sessionHistory.push(record);
    }
    const reviewed = new Set((_a = record.reviewedCardIds) != null ? _a : []);
    reviewedCardIds.forEach((id) => reviewed.add(id));
    const learned = new Set((_b = record.learnedCardIds) != null ? _b : []);
    learnedCardIds.forEach((id) => learned.add(id));
    record.reviewedCardIds = [...reviewed];
    record.learnedCardIds = [...learned];
    record.cardsReviewed = reviewed.size;
    record.cardsLearned = learned.size;
    record.collectionIds = [collectionId];
    const cutoff = addLocalDays(today, -365);
    this.settings.sessionHistory = this.settings.sessionHistory.filter((r) => r.date >= cutoff);
    this.settings.sessionHistory.sort((a, b) => a.date.localeCompare(b.date));
    await this.save();
  }
  /**
   * Возвращает коллекции, ограниченные областью статистики.
   * @param collectionId - ID коллекции; null/undefined означает все коллекции
   */
  getScopedCollections(collectionId) {
    if (!collectionId) return this.settings.collections;
    const collection = this.getCollection(collectionId);
    return collection ? [collection] : [];
  }
  /**
   * Возвращает агрегированную статистику по области статистики.
   * Централизует подсчёт, который раньше дублировался в GlobalStatisticsModal.
   * Карточка считается изученной при статусе 'learned' или repetitions >= 5.
   * @param collectionId - опциональный ID коллекции; без него — по всем коллекциям
   * @returns объект с общими счётчиками
   */
  getGlobalStats(collectionId) {
    const now = Date.now();
    let totalCards = 0;
    let newCards = 0;
    let dueCards = 0;
    let learnedCards = 0;
    for (const collection of this.getScopedCollections(collectionId)) {
      for (const card of collection.cards) {
        totalCards++;
        if (card.stats.status === "new") {
          newCards++;
        }
        if (card.stats.dueDate <= now) {
          dueCards++;
        }
        if (card.stats.status === "learned" || card.stats.repetitions >= 5) {
          learnedCards++;
        }
      }
    }
    const reviewsCount = this.getSessionHistory(collectionId).reduce((sum, record) => sum + record.cardsReviewed, 0);
    return { totalCards, newCards, dueCards, learnedCards, reviewsCount };
  }
  /**
   * Возвращает прогресс за сегодня относительно дневной цели.
   * Использует дневную запись истории сессий (берутся максимальные значения).
   * @param collectionId - опциональный ID коллекции для фильтрации истории
   * @returns выучено сегодня, цель из настроек (по умолчанию 10) и процент выполнения
   */
  getTodayProgress(collectionId) {
    const today = formatLocalDate();
    const record = this.getSessionHistory(collectionId).find((r) => r.date === today);
    const dailyGoal = Math.max(1, Number(this.settings.dailyGoal) || 10);
    const done = (record == null ? void 0 : record.cardsLearned) || 0;
    return {
      done,
      goal: dailyGoal,
      percent: Math.min(100, Math.round(done / dailyGoal * 100))
    };
  }
  /**
   * Возвращает распределение карточек по статусам обучения.
   * @param collectionId - опциональный ID коллекции; без него — по всем карточкам
   * @returns объект со счётчиками для каждого статуса CardStatistics
   */
  getStatusDistribution(collectionId) {
    const distribution = { new: 0, learning: 0, review: 0, learned: 0 };
    for (const collection of this.getScopedCollections(collectionId)) {
      for (const card of collection.cards) {
        distribution[card.stats.status]++;
      }
    }
    return distribution;
  }
  /**
   * Устанавливает дневную цель по карточкам и сохраняет данные.
   * Отдельный метод нужен, чтобы цель можно было менять прямо
   * из модалки статистики (plugin.settings и данные DataManager —
   * два независимых объекта, обновлять нужно оба).
   * @param goal - новая цель (карточек в день)
   * @returns Promise, который разрешается после сохранения изменений
   */
  async setDailyGoal(goal) {
    this.settings.dailyGoal = goal;
    await this.save();
  }
  /**
   * Возвращает историю сессий обучения за последние 365 дней.
   * Используется для построения дневной статистики (за день берутся
   * максимальные значения, а не сумма).
   * @param collectionId - опциональный ID коллекции; возвращаются только
   *   сессии, зафиксированные в этой коллекции (легаси-записи без привязки
   *   учитываются только в режиме всех коллекций)
   * @returns массив записей SessionRecord (пустой, если истории ещё нет)
   */
  getSessionHistory(collectionId) {
    var _a;
    const history = this.settings.sessionHistory || [];
    const filtered = collectionId ? history.filter(
      (r) => {
        var _a2;
        return r.collectionId ? r.collectionId === collectionId : (_a2 = r.collectionIds) == null ? void 0 : _a2.includes(collectionId);
      }
    ) : history;
    const byDate = /* @__PURE__ */ new Map();
    for (const record of filtered) {
      let aggregate = byDate.get(record.date);
      if (!aggregate) {
        aggregate = {
          reviewedIds: /* @__PURE__ */ new Set(),
          learnedIds: /* @__PURE__ */ new Set(),
          legacyReviewed: 0,
          legacyLearned: 0,
          collectionIds: /* @__PURE__ */ new Set()
        };
        byDate.set(record.date, aggregate);
      }
      if (Array.isArray(record.reviewedCardIds)) {
        record.reviewedCardIds.forEach((id) => aggregate.reviewedIds.add(id));
      } else {
        aggregate.legacyReviewed += record.cardsReviewed || 0;
      }
      if (Array.isArray(record.learnedCardIds)) {
        record.learnedCardIds.forEach((id) => aggregate.learnedIds.add(id));
      } else {
        aggregate.legacyLearned += record.cardsLearned || 0;
      }
      if (record.collectionId) {
        aggregate.collectionIds.add(record.collectionId);
      } else {
        (_a = record.collectionIds) == null ? void 0 : _a.forEach((id) => aggregate.collectionIds.add(id));
      }
    }
    return Array.from(byDate.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([date, aggregate]) => ({
      date,
      cardsReviewed: aggregate.reviewedIds.size + aggregate.legacyReviewed,
      cardsLearned: aggregate.learnedIds.size + aggregate.legacyLearned,
      collectionIds: [...aggregate.collectionIds]
    }));
  }
  /**
   * Очищает статистику обучения в заданной области.
   * Сбрасывает CardStatistics карточек (repetitions = 0, dueDate = now,
   * status = 'new') и удаляет историю сессий.
   * @param collectionId - ID коллекции для точечной очистки;
   *   null/undefined — полная очистка (все карточки и вся история сессий)
   * @returns Promise, который разрешается после сохранения изменений
   */
  async clearStatistics(collectionId) {
    for (const collection of this.getScopedCollections(collectionId)) {
      for (const card of collection.cards) {
        card.stats = this.getDefaultStats();
      }
    }
    if (collectionId) {
      this.settings.sessionHistory = this.settings.sessionHistory.filter((r) => {
        if (r.collectionId === collectionId) return false;
        if (!r.collectionIds) return true;
        const rest = r.collectionIds.filter((id) => id !== collectionId);
        if (rest.length === 0) return false;
        r.collectionIds = rest;
        return true;
      });
    } else {
      this.settings.sessionHistory = [];
    }
    await this.save();
  }
  /**
   * Возвращает карточки, срок повторения которых уже наступил.
   * Новые карточки попадают в выборку автоматически, так как их dueDate
   * равен моменту создания.
   * @param collectionIds - список ID коллекций для фильтрации;
   *   пустой массив означает поиск по всем коллекциям
   * @returns массив объектов Flashcard, готовых к повторению
   */
  getDueCards(collectionIds) {
    const now = Date.now();
    const dueCards = [];
    for (const collection of this.settings.collections) {
      if (collectionIds.length > 0 && !collectionIds.includes(collection.id)) {
        continue;
      }
      for (const card of collection.cards) {
        if (card.stats.dueDate <= now) {
          dueCards.push(card);
        }
      }
    }
    return dueCards;
  }
  // ==========================================================================
  // Утилиты
  // ==========================================================================
  /**
   * Генерирует уникальный ID
   */
  generateId() {
    return crypto.randomUUID();
  }
  /**
   * Возвращает статистику по умолчанию для новой карточки
   */
  getDefaultStats() {
    return {
      status: "new",
      interval: 0,
      easeFactor: 2.5,
      repetitions: 0,
      dueDate: Date.now(),
      lastReviewed: null
    };
  }
};

// data/StorageService.ts
var StorageService = class {
  constructor(app) {
    this.app = app;
  }
  /**
   * Проверяет, существует ли папка, и создаёт её рекурсивно при необходимости
   */
  async ensureFolderExists(folderPath) {
    const adapter = this.app.vault.adapter;
    const normalized = folderPath.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
    if (!normalized) return;
    let current = "";
    for (const segment of normalized.split("/")) {
      if (!segment) continue;
      current = current ? `${current}/${segment}` : segment;
      if (!await adapter.exists(current)) {
        await adapter.mkdir(current);
      }
    }
  }
  /**
   * Копирует файл .md из sourcePath в targetFolder
   */
  async copyFileWithAssets(sourcePath, targetFolder) {
    const adapter = this.app.vault.adapter;
    const fileName = this.getFileNameFromPath(sourcePath);
    const targetPath = `${targetFolder}/${fileName}`;
    const content = await adapter.read(sourcePath);
    await this.ensureFolderExists(targetFolder);
    await adapter.write(targetPath, content);
    return targetPath;
  }
  /**
   * Сканирует контент на медиафайлы, копирует их и обновляет пути
   */
  async copyMediaFiles(content, sourceFolder, targetAssetsFolder) {
    const adapter = this.app.vault.adapter;
    const copiedFiles = [];
    let newContent = content;
    const mediaRegex = /!\[\[([^\]|]+\.(?:png|jpg|jpeg|gif|svg|webp|mp3|wav|ogg|mp4|webm|mov))\]\]/g;
    const matches = Array.from(content.matchAll(mediaRegex));
    for (const match of matches) {
      const mediaFileName = match[1];
      const fullMediaPath = `${sourceFolder}/${mediaFileName}`;
      const mediaExists = await adapter.exists(fullMediaPath);
      if (!mediaExists) {
        continue;
      }
      await this.ensureFolderExists(targetAssetsFolder);
      const mediaContent = await adapter.readBinary(fullMediaPath);
      const targetMediaPath = `${targetAssetsFolder}/${mediaFileName}`;
      await adapter.writeBinary(targetMediaPath, mediaContent);
      const oldLink = match[0];
      const newLink = `![[assets/${mediaFileName}]]`;
      newContent = newContent.replace(oldLink, newLink);
      copiedFiles.push(mediaFileName);
    }
    return { newContent, copiedFiles };
  }
  /**
   * Проверяет существование файла
   */
  async fileExists(filePath) {
    const adapter = this.app.vault.adapter;
    return await adapter.exists(filePath);
  }
  /**
   * Извлекает имя файла из полного пути
   */
  getFileNameFromPath(filePath) {
    return filePath.split("/").pop() || filePath;
  }
};

// settings/settings.ts
var import_obsidian12 = require("obsidian");

// collections/CollectionView.ts
var import_obsidian10 = require("obsidian");

// statistics/GlobalStatisticsModal.ts
var import_obsidian2 = require("obsidian");

// statistics/Charts.ts
var STATUS_COLORS = {
  new: "#ff5c8a",
  // неоново-розовый
  learning: "#ffd93d",
  // неоново-жёлтый
  review: "#39ff88",
  // неоново-зелёный
  learned: "#4d96ff"
  // неоново-синий
};
function getStatusLabels() {
  return {
    new: t("charts.status.new"),
    learning: t("charts.status.learning"),
    review: t("charts.status.review"),
    learned: t("charts.status.learned")
  };
}
var ANIMATION_DURATION = 600;
var DEFAULT_GLOW = { intensity: 50, radius: 10 };
function normalizeGlow(glow) {
  var _a, _b;
  const intensity = (_a = glow == null ? void 0 : glow.intensity) != null ? _a : DEFAULT_GLOW.intensity;
  const radius = (_b = glow == null ? void 0 : glow.radius) != null ? _b : DEFAULT_GLOW.radius;
  return {
    alpha: Math.max(0, Math.min(1, intensity / 100)),
    radius: Math.max(0, Math.min(20, radius))
  };
}
function hexToRgba(hex, alpha) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
function cssVar(canvas, name, fallback) {
  const value = getComputedStyle(canvas).getPropertyValue(name).trim();
  return value || fallback;
}
var activeAnimations = /* @__PURE__ */ new WeakMap();
function setupCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = rect.width || canvas.width;
  const height = rect.height || canvas.height;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}
function animateChart(canvas, draw) {
  const previous = activeAnimations.get(canvas);
  if (previous !== void 0) {
    cancelAnimationFrame(previous);
  }
  const start = performance.now();
  const step = (now) => {
    const t2 = Math.min(1, (now - start) / ANIMATION_DURATION);
    const progress = 1 - Math.pow(1 - t2, 3);
    draw(progress);
    if (t2 < 1) {
      activeAnimations.set(canvas, requestAnimationFrame(step));
    } else {
      activeAnimations.delete(canvas);
    }
  };
  activeAnimations.set(canvas, requestAnimationFrame(step));
}
function renderStatusDistribution(canvas, distribution, glow) {
  const ctx = setupCanvas(canvas);
  if (!ctx) return;
  const rect = canvas.getBoundingClientRect();
  const width = rect.width || canvas.width;
  const height = rect.height || canvas.height;
  const total = distribution.new + distribution.learning + distribution.review + distribution.learned;
  if (total === 0) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = cssVar(canvas, "--text-muted", "#999");
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(t("charts.noCards"), width / 2, height / 2);
    return;
  }
  const centerX = width / 2;
  const centerY = height / 2;
  const legendSpace = 22;
  const radius = Math.min(width, height - legendSpace) / 2 - 14;
  const circleCenterY = (height - legendSpace) / 2;
  const statusLabels = getStatusLabels();
  const segments = [
    { value: distribution.new, color: STATUS_COLORS.new, label: statusLabels.new },
    { value: distribution.learning, color: STATUS_COLORS.learning, label: statusLabels.learning },
    { value: distribution.review, color: STATUS_COLORS.review, label: statusLabels.review },
    { value: distribution.learned, color: STATUS_COLORS.learned, label: statusLabels.learned }
  ];
  const fullSegment = segments.find((seg) => seg.value === total);
  const isFullPie = fullSegment !== void 0;
  const draw = (progress) => {
    ctx.clearRect(0, 0, width, height);
    const { alpha: glowAlpha, radius: glowRadius } = normalizeGlow(glow);
    const strokeGlowRadius = Math.round(glowRadius * 0.8);
    const traceSlice = (from, to) => {
      ctx.beginPath();
      ctx.moveTo(centerX, circleCenterY);
      ctx.arc(centerX, circleCenterY, radius, from, to);
      ctx.closePath();
    };
    let startAngle = -Math.PI / 2;
    const sweep = Math.PI * 2 * progress;
    segments.forEach((segment) => {
      if (segment.value === 0) return;
      const fullSliceAngle = segment.value / total * Math.PI * 2;
      const sliceAngle = isFullPie ? fullSliceAngle : Math.min(fullSliceAngle, Math.max(0, sweep - (startAngle + Math.PI / 2)));
      if (sliceAngle <= 0) {
        startAngle += fullSliceAngle;
        return;
      }
      const endAngle = startAngle + sliceAngle;
      ctx.save();
      ctx.globalAlpha = (0.25 + 0.75 * progress) * glowAlpha;
      ctx.shadowColor = hexToRgba(segment.color, glowAlpha);
      ctx.shadowBlur = glowRadius * 2;
      traceSlice(startAngle, endAngle);
      ctx.fillStyle = segment.color;
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.25 + 0.75 * progress;
      ctx.shadowColor = hexToRgba(segment.color, glowAlpha);
      ctx.shadowBlur = glowRadius;
      traceSlice(startAngle, endAngle);
      ctx.fillStyle = segment.color;
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.25 + 0.75 * progress;
      ctx.shadowColor = hexToRgba(segment.color, glowAlpha * 0.8);
      ctx.shadowBlur = strokeGlowRadius;
      traceSlice(startAngle, endAngle);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
      startAngle += fullSliceAngle;
    });
    startAngle = -Math.PI / 2;
    segments.forEach((segment) => {
      if (segment.value === 0) return;
      const sliceAngle = segment.value / total * Math.PI * 2;
      const percent = Math.round(segment.value / total * 100);
      if (percent >= 8 && progress > 0.5) {
        const midAngle = startAngle + sliceAngle / 2;
        const labelRadius = radius * 0.65;
        const x = centerX + Math.cos(midAngle) * labelRadius;
        const y = circleCenterY + Math.sin(midAngle) * labelRadius;
        ctx.save();
        ctx.globalAlpha = (progress - 0.5) * 2;
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`${percent}%`, x, y);
        ctx.restore();
      }
      startAngle += sliceAngle;
    });
    if (isFullPie && fullSegment && progress > 0.5) {
      ctx.save();
      ctx.globalAlpha = (progress - 0.5) * 2;
      ctx.fillStyle = fullSegment.color;
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(`100% \u2014 ${fullSegment.label}`, width / 2, circleCenterY + radius + 6);
      ctx.restore();
    }
  };
  animateChart(canvas, draw);
}

// statistics/GlobalStatisticsModal.ts
var GlobalStatisticsModal = class extends import_obsidian2.Modal {
  constructor(app, plugin) {
    super(app);
    this.currentChartDays = 7;
    /** Текущая область статистики (по умолчанию — все коллекции) */
    this.statsScope = "all";
    /** Таймер отложенной перерисовки при изменении настроек свечения */
    this.redrawTimeout = null;
    this.eventCleanups = [];
    /**
     * Отложенная перерисовка модалки при изменении настроек свечения.
     * Дебаунс нужен, чтобы слайдер не перезапускал анимацию графиков
     * на каждый тик перетаскивания.
     */
    this.handleChartsRedraw = () => {
      if (this.redrawTimeout !== null) {
        window.clearTimeout(this.redrawTimeout);
      }
      this.redrawTimeout = window.setTimeout(() => {
        this.redrawTimeout = null;
        this.render();
      }, 200);
    };
    /**
     * Мгновенная перерисовка при изменении дневной цели в настройках:
     * карточка «Цель на сегодня» всегда должна показывать актуальное
     * значение из plugin.settings.dailyGoal
     */
    this.handleDailyGoalChanged = () => {
      this.render();
    };
    this.plugin = plugin;
  }
  onOpen() {
    this.eventCleanups.push(
      onAppEvent(this.app, CHARTS_REDRAW, this.handleChartsRedraw),
      onAppEvent(this.app, DAILY_GOAL_CHANGED, this.handleDailyGoalChanged),
      onAppEvent(this.app, LANGUAGE_CHANGED, () => this.render())
    );
    this.render();
  }
  onClose() {
    this.eventCleanups.forEach((cleanup) => cleanup());
    this.eventCleanups = [];
    if (this.redrawTimeout !== null) {
      window.clearTimeout(this.redrawTimeout);
      this.redrawTimeout = null;
    }
    const { contentEl } = this;
    contentEl.empty();
  }
  /**
   * Возвращает актуальную дневную цель напрямую из настроек плагина.
   * Читается при каждом рендере, поэтому модалка всегда показывает
   * текущее значение (в т.ч. изменённое в настройках при открытой модалке).
   */
  getDailyGoal() {
    const goal = this.plugin.settings.dailyGoal;
    return typeof goal === "number" && goal > 0 ? goal : 10;
  }
  /**
   * Возвращает цвет неона карточки цели из настроек.
   * Пустая строка означает «не задан» — CSS использует fallback
   * var(--interactive-accent).
   */
  getGoalNeonColor() {
    var _a, _b;
    return (_b = (_a = this.plugin.settings.learningUi) == null ? void 0 : _a.goalNeonColor) != null ? _b : "";
  }
  /**
   * Возвращает цвет неона переключателя области статистики из настроек.
   * Пустая строка означает «не задан» — CSS использует fallback
   * var(--interactive-accent).
   */
  getScopeToggleNeonColor() {
    var _a, _b;
    return (_b = (_a = this.plugin.settings.learningUi) == null ? void 0 : _a.scopeToggleNeonColor) != null ? _b : "";
  }
  /**
   * Возвращает настройки неонового свечения диаграмм из LearningUiSettings
   */
  getChartGlow() {
    var _a, _b;
    const ui = this.plugin.settings.learningUi;
    return {
      intensity: (_a = ui == null ? void 0 : ui.chartGlowIntensity) != null ? _a : 50,
      radius: (_b = ui == null ? void 0 : ui.chartGlowRadius) != null ? _b : 10
    };
  }
  /**
   * Полностью перерисовывает содержимое модалки.
   * Вызывается при открытии и при переключении области статистики,
   * чтобы все графики и цифры обновились согласованно.
   */
  render() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("qa-stats-modal");
    contentEl.createEl("h2", { text: t("stats.title") });
    this.renderScopeToggle(contentEl);
    this.renderTopPanel(contentEl);
    this.renderChartSection(contentEl);
    this.renderDetailedStats(contentEl);
    this.renderCollectionsList(contentEl);
    this.renderActionButtons(contentEl);
  }
  /**
   * Возвращает ID коллекции для текущей области статистики
   * (null — все коллекции)
   */
  getScopeCollectionId() {
    var _a, _b;
    if (this.statsScope !== "current") return null;
    return (_b = (_a = this.plugin.dataManager.getActiveCollection()) == null ? void 0 : _a.id) != null ? _b : null;
  }
  /**
   * Рендерит переключатель области статистики:
   * «Текущая коллекция» / «Все коллекции».
   * Цвет неона активной кнопки берётся из настроек и передаётся
   * в CSS через переменную (fallback — var(--interactive-accent)).
   */
  renderScopeToggle(container) {
    const activeCollection = this.plugin.dataManager.getActiveCollection();
    const scopeLabel = activeCollection ? activeCollection.name : null;
    const toggle = container.createDiv({ cls: "qa-scope-toggle" });
    const neonColor = this.getScopeToggleNeonColor();
    if (neonColor) {
      toggle.style.setProperty("--qa-scope-neon-color", neonColor);
    } else {
      toggle.style.removeProperty("--qa-scope-neon-color");
    }
    const options = [
      { id: "current", label: t("stats.scope.current"), disabled: !activeCollection },
      { id: "all", label: t("stats.scope.all"), disabled: false }
    ];
    options.forEach((opt) => {
      const btn = toggle.createEl("button", {
        text: opt.label,
        cls: this.statsScope === opt.id ? "active" : ""
      });
      if (opt.disabled) {
        btn.disabled = true;
        btn.title = t("stats.scope.noActive");
      }
      btn.onclick = () => {
        if (this.statsScope === opt.id) return;
        this.statsScope = opt.id;
        this.render();
      };
    });
    if (this.statsScope === "current" && scopeLabel) {
      const caption = container.createDiv({ cls: "qa-scope-caption" });
      caption.setText(t("stats.scope.caption", { name: scopeLabel }));
      if (neonColor) {
        caption.style.setProperty("--qa-scope-neon-color", neonColor);
      }
    }
  }
  /**
   * Рендерит кнопки очистки статистики и экспорта.
   * Текст кнопки очистки зависит от выбранной области.
   */
  renderActionButtons(container) {
    const isAll = this.statsScope === "all";
    const clearBtn = container.createEl("button", {
      text: isAll ? t("stats.clear") : t("stats.clearCurrent"),
      cls: "qa-clear-stats-btn"
    });
    clearBtn.onclick = () => this.openClearConfirm();
    const exportBtn = container.createEl("button", {
      text: t("stats.export"),
      cls: "mod-cta qa-export-btn"
    });
    exportBtn.addEventListener("click", async () => {
      const stats = this.plugin.dataManager.getGlobalStats(this.getScopeCollectionId());
      const collections = this.getScopedCollections();
      const report = this.generateMarkdownReport(stats, collections, isAll);
      try {
        await navigator.clipboard.writeText(report);
        new import_obsidian2.Notice(t("stats.notice.copied"));
      } catch (err) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F:", err);
        new import_obsidian2.Notice(t("stats.notice.copyError"));
      }
    });
  }
  /**
   * Возвращает коллекции в текущей области статистики
   */
  getScopedCollections() {
    const collectionId = this.getScopeCollectionId();
    const all = this.plugin.dataManager.getAllCollections();
    if (!collectionId) return all;
    return all.filter((c) => c.id === collectionId);
  }
  /**
   * Открывает модальное окно подтверждения очистки статистики
   * с текстом, зависящим от выбранной области
   */
  openClearConfirm() {
    const isAll = this.statsScope === "all";
    const activeCollection = this.plugin.dataManager.getActiveCollection();
    const message = isAll ? t("stats.clearConfirm.all") : activeCollection ? t("stats.clearConfirm.current", { name: activeCollection.name }) : t("stats.clearConfirm.noActive");
    if (!isAll && !activeCollection) {
      new import_obsidian2.Notice(t("stats.notice.selectActive"));
      return;
    }
    new ClearStatsConfirmModal(this.app, message, async () => {
      await this.plugin.dataManager.clearStatistics(this.getScopeCollectionId());
      new import_obsidian2.Notice(isAll ? t("stats.notice.cleared") : t("stats.notice.clearedCurrent"));
      this.render();
    }).open();
  }
  /**
   * Рендерит верхнюю панель с серией и целью на день
   */
  renderTopPanel(container) {
    const streakData = this.calculateStreak();
    const row = container.createDiv({ cls: "qa-stats-row" });
    const streakCard = row.createDiv({ cls: "qa-streak-card" });
    streakCard.createDiv({
      cls: "qa-streak-label",
      text: streakData.days > 0 ? t("stats.streak.labelAlready") : t("stats.streak.label")
    });
    streakCard.createDiv({
      cls: "qa-streak-value",
      text: `${streakData.days} ${plural("stats.day", streakData.days)}`
    });
    streakCard.createDiv({
      cls: "qa-streak-record",
      text: t("stats.streak.record", { count: streakData.record })
    });
    const goalCard = row.createDiv({ cls: "qa-goal-card" });
    this.renderGoalCard(goalCard, streakData);
  }
  /**
   * Рендерит карточку цели на сегодня с кнопкой редактирования.
   * Отдельный метод нужен, чтобы после сохранения новой цели
   * перерисовать только карточку, а не всю модалку.
   */
  renderGoalCard(goalCard, streakData) {
    goalCard.empty();
    const neonColor = this.getGoalNeonColor();
    if (neonColor) {
      goalCard.style.setProperty("--qa-goal-neon-color", neonColor);
    } else {
      goalCard.style.removeProperty("--qa-goal-neon-color");
    }
    goalCard.createDiv({ cls: "qa-goal-label", text: t("stats.goal.label") });
    const circleContainer = goalCard.createDiv({ cls: "qa-goal-circle-container" });
    const svg = circleContainer.createSvg("svg", {
      attr: { width: "60", height: "60", viewBox: "0 0 36 36" }
    });
    const arc = "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831";
    svg.createSvg("path", { cls: "bg", attr: { d: arc } });
    svg.createSvg("path", {
      cls: "fill",
      attr: { d: arc, "stroke-dasharray": `${streakData.percent}, 100` }
    });
    circleContainer.createDiv({
      cls: "qa-goal-text",
      text: `${streakData.done}/${streakData.goal}`
    });
    const editBtn = goalCard.createEl("button", { cls: "qa-goal-edit-btn" });
    editBtn.setAttribute("aria-label", t("stats.goal.edit"));
    (0, import_obsidian2.setIcon)(editBtn, "pencil");
    editBtn.onclick = () => this.openGoalEditor(goalCard);
  }
  /**
   * Открывает встроенный редактор цели: заменяет круговой индикатор
   * на числовой input. Сохранение — по кнопке или Enter.
   */
  openGoalEditor(goalCard) {
    const currentGoal = this.plugin.settings.dailyGoal || 10;
    goalCard.empty();
    goalCard.createDiv({ cls: "qa-goal-label", text: t("stats.goal.label") });
    const editor = goalCard.createDiv({ cls: "qa-goal-editor" });
    const input = editor.createEl("input", {
      type: "number",
      cls: "qa-goal-input"
    });
    input.value = String(currentGoal);
    input.min = "1";
    input.max = "999";
    const saveBtn = editor.createEl("button", {
      text: t("stats.goal.save"),
      cls: "qa-goal-save-btn"
    });
    const commit = async () => {
      const num = parseInt(input.value, 10);
      if (isNaN(num) || num < 1 || num > 999) {
        new import_obsidian2.Notice(t("stats.notice.goalRange"));
        return;
      }
      if (num === currentGoal) {
        this.render();
        return;
      }
      await this.plugin.dataManager.setDailyGoal(num);
      new import_obsidian2.Notice(t("stats.notice.goalSet", { count: num }));
      this.render();
    };
    saveBtn.onclick = () => void commit();
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        void commit();
      }
    });
    input.focus();
    input.select();
  }
  /**
   * Рендерит секцию с графиком и табами
   */
  renderChartSection(container) {
    const tabsContainer = container.createDiv({ cls: "qa-graph-tabs" });
    const tabs = [
      { label: t("stats.tab.7"), days: 7 },
      { label: t("stats.tab.30"), days: 30 },
      { label: t("stats.tab.all"), days: 365 }
    ];
    tabs.forEach((tab) => {
      const btn = tabsContainer.createEl("button", {
        text: tab.label,
        cls: this.currentChartDays === tab.days ? "active" : ""
      });
      btn.setAttribute("data-days", tab.days.toString());
      btn.onclick = () => {
        this.currentChartDays = tab.days;
        this.updateChart();
      };
    });
    const periodTitle = container.createDiv({ cls: "qa-period-title" });
    periodTitle.id = "qa-period-title";
    periodTitle.textContent = this.getPeriodTitle(this.currentChartDays);
    const chartContainer = container.createDiv({ cls: "qa-graph-container" });
    chartContainer.id = "qa-chart-container";
    this.renderChart(chartContainer, this.currentChartDays);
    const chartNote = container.createDiv("qa-chart-note");
    chartNote.setText(t("stats.chartNote"));
    chartNote.style.cssText = "font-size: 11px; color: var(--text-muted); margin-top: 4px; text-align: center;";
  }
  /**
   * Рендерит детальную статистику в стиле Reword
   */
  renderDetailedStats(container) {
    const collectionId = this.getScopeCollectionId();
    const distribution = this.plugin.dataManager.getStatusDistribution(collectionId);
    const distributionTotal = distribution.new + distribution.learning + distribution.review + distribution.learned;
    container.createEl("h3", { text: t("stats.detailed") });
    const statsNote = container.createDiv("qa-stats-note");
    statsNote.setText(t("stats.detailedNote"));
    statsNote.style.cssText = "font-size: 11px; color: var(--text-muted); margin-bottom: 12px;";
    const listContainer = container.createDiv({ cls: "qa-detail-list" });
    const statsItems = [
      { label: t("stats.item.total"), value: distributionTotal },
      { label: t("stats.item.new"), value: distribution.new },
      { label: t("stats.item.learning"), value: distribution.learning },
      { label: t("stats.item.review"), value: distribution.review },
      { label: t("stats.item.learned"), value: distribution.learned }
    ];
    statsItems.forEach((item) => {
      const row = listContainer.createDiv({ cls: "qa-stat-row" });
      row.createSpan({ cls: "qa-stat-value", text: String(item.value) });
      row.createSpan({ cls: "qa-stat-label", text: item.label });
    });
    container.createEl("h4", { text: t("stats.distribution") });
    const statusCanvas = container.createEl("canvas", { cls: "qa-stats-chart" });
    statusCanvas.width = 300;
    statusCanvas.height = 200;
    renderStatusDistribution(statusCanvas, distribution, this.getChartGlow());
    this.fadeInChart(statusCanvas);
    const legend = container.createDiv({ cls: "qa-status-legend" });
    const statusLabels = getStatusLabels();
    const legendItems = [
      { key: "new", count: distribution.new },
      { key: "learning", count: distribution.learning },
      { key: "review", count: distribution.review },
      { key: "learned", count: distribution.learned }
    ];
    legendItems.forEach((item) => {
      const entry = legend.createDiv({ cls: "qa-status-legend-item" });
      const colorDot = entry.createDiv({ cls: "qa-status-legend-color" });
      colorDot.style.backgroundColor = STATUS_COLORS[item.key];
      entry.createSpan({ text: `${statusLabels[item.key]}: ${item.count}` });
    });
  }
  /**
   * Плавно проявляет canvas-график: класс добавляется в следующем кадре,
   * чтобы сработал CSS-transition по opacity
   */
  fadeInChart(canvas) {
    requestAnimationFrame(() => canvas.addClass("qa-chart-visible"));
  }
  /**
   * Рендерит компактный список коллекций
   */
  renderCollectionsList(container) {
    const collections = this.getScopedCollections();
    if (collections.length === 0) return;
    container.createEl("h3", { text: t("stats.collections") });
    const list = container.createDiv({ cls: "qa-collection-list-compact" });
    collections.forEach((col) => {
      var _a;
      const due = col.cards.filter((c) => c.stats.dueDate <= Date.now()).length;
      const isActive = col.id === ((_a = this.plugin.dataManager.getActiveCollection()) == null ? void 0 : _a.id);
      const item = list.createDiv({
        cls: isActive ? "qa-collection-item active" : "qa-collection-item"
      });
      item.createDiv({ cls: "qa-collection-name", text: col.name });
      const statsEl = item.createDiv({ cls: "qa-collection-stats" });
      statsEl.createSpan({
        cls: "qa-collection-total",
        text: String(col.cards.length)
      });
      statsEl.createSpan({
        cls: "qa-collection-due",
        text: String(due)
      });
    });
  }
  /**
   * Расчет серии (streak) и цели на день для текущей области статистики
   */
  calculateStreak() {
    const history = this.plugin.dataManager.getSessionHistory(this.getScopeCollectionId());
    const today = formatLocalDate();
    const dates = Array.from(new Set(history.map((h) => h.date))).sort();
    const dateSet = new Set(dates);
    let recordStreak = 0;
    let tempStreak = 0;
    for (let i = 0; i < dates.length; i++) {
      if (i === 0 || daysBetweenLocalDates(dates[i - 1], dates[i]) === 1) {
        tempStreak++;
      } else {
        tempStreak = 1;
      }
      recordStreak = Math.max(recordStreak, tempStreak);
    }
    let currentStreak = 0;
    let cursor = dateSet.has(today) ? today : addLocalDays(today, -1);
    while (dateSet.has(cursor)) {
      currentStreak++;
      cursor = addLocalDays(cursor, -1);
    }
    const done = this.plugin.dataManager.getTodayProgress(this.getScopeCollectionId()).done;
    const goal = this.getDailyGoal();
    const percent = Math.min(100, Math.round(done / goal * 100));
    return {
      days: currentStreak,
      record: recordStreak,
      goal,
      done,
      percent
    };
  }
  /**
   * Проверяет, являются ли даты последовательными днями
   */
  isConsecutiveDay(date1, date2) {
    return daysBetweenLocalDates(date1, date2) === 1;
  }
  /**
   * Форматирует метку даты в зависимости от периода
   */
  formatDateLabel(dateStr, period) {
    var _a;
    const date = (_a = parseLocalDate(dateStr)) != null ? _a : new Date(dateStr);
    if (period === "7d") {
      return date.getDate().toString();
    }
    if (period === "30d") {
      return `${date.getDate().toString().padStart(2, "0")}.${(date.getMonth() + 1).toString().padStart(2, "0")}`;
    }
    return date.toLocaleDateString(getLocale(), { month: "short" });
  }
  /**
   * Форматирует число для отображения (сокращение K для чисел >= 1000)
   */
  formatNumber(value) {
    if (value < 1e3) {
      return value.toString();
    }
    const formatted = (value / 1e3).toFixed(1);
    return formatted.replace(/\.0$/, "") + "K";
  }
  /**
   * Возвращает заголовок периода для графика
   */
  getPeriodTitle(days) {
    const today = /* @__PURE__ */ new Date();
    const locale = getLocale();
    if (days === 7) {
      return today.toLocaleDateString(locale, { month: "long", year: "numeric" });
    } else if (days === 30) {
      const startDate = new Date(today);
      startDate.setDate(startDate.getDate() - 29);
      const startMonth = startDate.getMonth();
      const endMonth = today.getMonth();
      const startYear = startDate.getFullYear();
      const endYear = today.getFullYear();
      if (startMonth === endMonth && startYear === endYear) {
        return today.toLocaleDateString(locale, { month: "long", year: "numeric" });
      } else {
        const startMonthName = startDate.toLocaleDateString(locale, { month: "long" });
        const endMonthName = today.toLocaleDateString(locale, { month: "long" });
        if (startYear === endYear) {
          return `${startMonthName} \u2013 ${endMonthName} ${endYear}`;
        } else {
          return `${startMonthName} ${startYear} \u2013 ${endMonthName} ${endYear}`;
        }
      }
    } else if (days === 365) {
      const history = this.plugin.dataManager.getSessionHistory(this.getScopeCollectionId());
      if (history.length === 0) {
        return t("stats.period.allTime");
      }
      const dates = history.map((h) => parseLocalDate(h.date)).filter((d) => !!d);
      if (dates.length === 0) return t("stats.period.allTime");
      const minDate = new Date(Math.min(...dates.map((d) => d.getTime())));
      const maxDate = new Date(Math.max(...dates.map((d) => d.getTime())));
      const minMonth = minDate.toLocaleDateString(locale, { month: "long", year: "numeric" });
      const maxMonth = maxDate.toLocaleDateString(locale, { month: "long", year: "numeric" });
      return t("stats.period.fromTo", { from: minMonth, to: maxMonth });
    }
    return "";
  }
  /**
   * Получает данные за период для графика
   */
  getChartData(days) {
    const collectionId = this.getScopeCollectionId();
    const history = this.plugin.dataManager.getSessionHistory(collectionId);
    const newCardsByDay = this.getNewCardsByDay();
    if (days === 365) {
      const monthData = this.aggregateByMonth(history);
      return monthData;
    }
    const today = /* @__PURE__ */ new Date();
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = formatLocalDate(date);
      const session = history.find((h) => h.date === dateStr);
      result.push({
        date: dateStr,
        newCards: newCardsByDay.get(dateStr) || 0,
        reviewed: (session == null ? void 0 : session.cardsReviewed) || 0,
        learned: (session == null ? void 0 : session.cardsLearned) || 0
      });
    }
    return result;
  }
  /**
   * Рендерит график активности (стековая диаграмма)
   */
  renderChart(container, days) {
    container.empty();
    const period = days === 7 ? "7d" : days === 30 ? "30d" : "all";
    const data = this.getChartData(days);
    if (data.length === 0) {
      container.createEl("p", {
        text: t("stats.noActivity"),
        cls: "qa-empty-message"
      });
      return;
    }
    const graphContainer = container.createDiv({ cls: "qa-graph-container" });
    const graphInner = graphContainer.createDiv({ cls: "qa-graph-inner" });
    let maxTotal = 1;
    data.forEach((item) => {
      const total = ("newCards" in item ? item.newCards : 0) + ("reviewed" in item ? item.reviewed : 0) + ("learned" in item ? item.learned : 0);
      maxTotal = Math.max(maxTotal, total);
    });
    const maxHeight = 120;
    const maxLabelsCount = data.reduce((max, item) => {
      const count = [
        "newCards" in item ? item.newCards : 0,
        "reviewed" in item ? item.reviewed : 0,
        "learned" in item ? item.learned : 0
      ].filter((v) => v > 0).length;
      return Math.max(max, count);
    }, 0);
    const topGap = 12;
    const topPadding = Math.max(40, (maxLabelsCount - 1) * 14 + topGap + 24);
    const availableWidth = container.clientWidth || 600;
    const labelFontSize = availableWidth >= 500 ? 12 : 10;
    const isAllTime = days === 365;
    const maxBarWidth = isAllTime ? 48 : Infinity;
    graphContainer.style.paddingTop = `${topPadding}px`;
    data.forEach((item) => {
      const isMonthData = "label" in item;
      const dateStr = isMonthData ? item.label : item.date;
      const newCards = isMonthData ? item.newCards : item.newCards;
      const reviewed = isMonthData ? item.reviewed : item.reviewed;
      const learned = isMonthData ? item.learned : item.learned;
      const total = newCards + reviewed + learned;
      const barWrapper = graphInner.createDiv({ cls: "qa-bar-wrapper" });
      if (isAllTime) {
        barWrapper.style.maxWidth = `${maxBarWidth}px`;
      }
      const segments = [
        { value: learned, cls: "qa-bar-segment qa-bar-learned", type: "learned" },
        { value: reviewed, cls: "qa-bar-segment qa-bar-reviewed", type: "reviewed" },
        { value: newCards, cls: "qa-bar-segment qa-bar-new", type: "new" }
      ];
      const totalHeight = total / maxTotal * maxHeight;
      const barStack = barWrapper.createDiv({ cls: "qa-bar-stack" });
      const segmentPositions = [];
      let bottomAccum = 0;
      segments.forEach((seg) => {
        if (seg.value > 0) {
          const h = Math.max(2, seg.value / maxTotal * maxHeight);
          barStack.createDiv({
            cls: seg.cls,
            attr: { style: `height: ${h}px;` }
          });
          segmentPositions.push({ seg, bottomPx: bottomAccum + h / 2 });
          bottomAccum += h;
        }
      });
      if (isAllTime) {
        segmentPositions.forEach(({ seg, bottomPx }) => {
          const sideLabel = barStack.createDiv({ cls: "qa-bar-side-label" });
          sideLabel.textContent = this.formatNumber(seg.value);
          sideLabel.style.top = `${maxHeight - bottomPx}px`;
          sideLabel.style.fontSize = `${labelFontSize}px`;
          sideLabel.style.left = "100%";
          sideLabel.style.marginLeft = "6px";
        });
      } else {
        const visibleSegments = segments.filter((seg) => seg.value > 0);
        const columnTopOffset = maxHeight - totalHeight;
        visibleSegments.forEach((seg, index) => {
          const topLabel = barStack.createDiv({ cls: "qa-bar-top-label" });
          topLabel.textContent = this.formatNumber(seg.value);
          topLabel.style.top = `${columnTopOffset - (topGap + index * 14)}px`;
          topLabel.style.fontSize = `${labelFontSize}px`;
        });
      }
      const labelText = isMonthData ? item.label : this.formatDateLabel(dateStr, period);
      const label = barWrapper.createDiv({
        cls: "qa-bar-label",
        text: labelText
      });
    });
    if (isAllTime) {
      const totalNew = data.reduce((s, d) => s + ("newCards" in d ? d.newCards : 0), 0);
      const totalReviewed = data.reduce((s, d) => s + ("reviewed" in d ? d.reviewed : 0), 0);
      const totalLearned = data.reduce((s, d) => s + ("learned" in d ? d.learned : 0), 0);
      const note = container.createDiv({ cls: "qa-chart-note" });
      note.setText(
        t("stats.allTimeSummary", {
          reviewed: totalReviewed,
          reviewWord: plural("stats.plural.review", totalReviewed),
          learned: totalLearned,
          learnedWord: plural("stats.plural.learned", totalLearned),
          new: totalNew,
          newWord: plural("stats.plural.newcard", totalNew)
        })
      );
    }
    this.renderLegend(container);
  }
  /**
   * Рендерит легенду графика
   */
  renderLegend(container) {
    const legend = container.createDiv("qa-graph-legend");
    const newItem = legend.createDiv("qa-legend-item");
    newItem.createDiv("qa-legend-color qa-legend-new");
    newItem.createSpan().setText(t("stats.legend.new"));
    const reviewedItem = legend.createDiv("qa-legend-item");
    reviewedItem.createDiv("qa-legend-color qa-legend-reviewed");
    reviewedItem.createSpan().setText(t("stats.legend.reviewed"));
    const learnedItem = legend.createDiv("qa-legend-item");
    learnedItem.createDiv("qa-legend-color qa-legend-learned");
    learnedItem.createSpan().setText(t("stats.legend.learned"));
  }
  /**
   * Обновляет график при переключении табов
   */
  updateChart() {
    const container = this.contentEl.querySelector("#qa-chart-container");
    if (container) {
      this.renderChart(container, this.currentChartDays);
    }
    const periodTitle = this.contentEl.querySelector("#qa-period-title");
    if (periodTitle) {
      periodTitle.textContent = this.getPeriodTitle(this.currentChartDays);
    }
    const tabButtons = this.contentEl.querySelectorAll(".qa-graph-tabs button");
    tabButtons.forEach((btn) => {
      const days = parseInt(btn.getAttribute("data-days") || "0");
      if (days === this.currentChartDays) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }
  /**
   * Получает распределение новых карточек по дням (дата создания -> количество)
   */
  getNewCardsByDay() {
    const newCardsByDay = /* @__PURE__ */ new Map();
    const allCards = this.getAllCardsFromCollections();
    for (const card of allCards) {
      const createdDate = formatLocalDate(new Date(card.created));
      const count = newCardsByDay.get(createdDate) || 0;
      newCardsByDay.set(createdDate, count + 1);
    }
    return newCardsByDay;
  }
  /**
   * Вспомогательный метод: получает карточки в текущей области статистики
   */
  getAllCardsFromCollections() {
    const collections = this.getScopedCollections();
    const allCards = [];
    collections.forEach((col) => {
      allCards.push(...col.cards);
    });
    return allCards;
  }
  /**
   * Агрегирует данные по месяцам для графика "Всё время".
   * Новые карточки берутся из дат создания карточек (getNewCardsByDay),
   * повторения и изучение — из истории сессий.
   */
  aggregateByMonth(history) {
    const months = {};
    const newCardsByDay = this.getNewCardsByDay();
    newCardsByDay.forEach((count, dateStr) => {
      const date = parseLocalDate(dateStr);
      if (!date) return;
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      if (!months[key]) {
        const label = date.toLocaleDateString(getLocale(), { month: "short", year: "2-digit" });
        months[key] = { label, newCards: 0, reviewed: 0, learned: 0 };
      }
      months[key].newCards += count;
    });
    history.forEach((record) => {
      const date = parseLocalDate(record.date);
      if (!date) return;
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      const label = date.toLocaleDateString(getLocale(), { month: "short", year: "2-digit" });
      if (!months[key]) {
        months[key] = { label, newCards: 0, reviewed: 0, learned: 0 };
      }
      months[key].reviewed += record.cardsReviewed || 0;
      months[key].learned += record.cardsLearned || 0;
    });
    return Object.keys(months).sort().map((key) => months[key]);
  }
  /**
   * Генерирует Markdown-отчет
   * @param stats - агрегированная статистика текущей области
   * @param collections - коллекции текущей области
   * @param isAllScope - признак области «Все коллекции» (для заголовка)
   */
  generateMarkdownReport(stats, collections, isAllScope) {
    let report = `${t("stats.report.title")}${isAllScope ? "" : t("stats.report.titleCurrent")}

`;
    report += `${t("stats.report.date", { date: (/* @__PURE__ */ new Date()).toLocaleDateString(getLocale()) })}
`;
    report += `${t("stats.report.total", { count: stats.totalCards })}
`;
    report += `${t("stats.report.due", { count: stats.dueCards })}
`;
    report += `${t("stats.report.learned", { count: stats.learnedCards })}
`;
    report += `${t("stats.report.reviews", { count: stats.reviewsCount })}

`;
    report += `${t("stats.report.byCollections")}
`;
    collections.forEach((col) => {
      const due = col.cards.filter((c) => c.stats.dueDate <= Date.now()).length;
      report += `${t("stats.report.collectionLine", { name: col.name, count: col.cards.length, due })}
`;
    });
    report += `
---
${t("stats.report.footer")}`;
    return report;
  }
};
var ClearStatsConfirmModal = class extends import_obsidian2.Modal {
  constructor(app, message, onConfirm) {
    super(app);
    this.message = message;
    this.onConfirm = onConfirm;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.addClass("qa-clear-confirm-modal");
    contentEl.createEl("p", { text: this.message, cls: "qa-clear-confirm-text" });
    const buttons = contentEl.createDiv({ cls: "qa-clear-confirm-buttons" });
    const cancelBtn = buttons.createEl("button", { text: t("stats.clearConfirm.cancel") });
    cancelBtn.onclick = () => this.close();
    const confirmBtn = buttons.createEl("button", {
      text: t("stats.clearConfirm.confirm"),
      cls: "mod-warning qa-clear-confirm-btn"
    });
    confirmBtn.onclick = async () => {
      confirmBtn.disabled = true;
      try {
        await this.onConfirm();
        this.close();
      } catch (error) {
        confirmBtn.disabled = false;
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0447\u0438\u0441\u0442\u043A\u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438:", error);
        new import_obsidian2.Notice(t("stats.notice.clearError", {
          error: error instanceof Error ? error.message : String(error)
        }));
      }
    };
  }
  onClose() {
    this.contentEl.empty();
  }
};

// learning/LearningConfigModal.ts
var import_obsidian3 = require("obsidian");
var LearningConfigModal = class extends import_obsidian3.Modal {
  constructor(app, collections) {
    super(app);
    this.config = {
      collectionId: "",
      filter: "all",
      order: "sequential"
    };
    this.collections = [];
    this.collections = collections;
    if (collections.length > 0) {
      this.config.collectionId = collections[0].id;
    }
  }
  set on_submit(callback) {
    this.onSubmit = callback;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: t("config.title") });
    new import_obsidian3.Setting(contentEl).setName(t("config.collection")).setDesc(t("config.collectionDesc")).addDropdown((dropdown) => {
      this.collections.forEach((col) => {
        dropdown.addOption(col.id, col.name);
      });
      if (this.collections.length > 0) {
        if (!this.config.collectionId) {
          this.config.collectionId = this.collections[0].id;
        }
        dropdown.setValue(this.config.collectionId);
      }
      dropdown.onChange((value) => {
        this.config.collectionId = value;
      });
    });
    new import_obsidian3.Setting(contentEl).setName(t("config.filter")).setDesc(t("config.filterDesc")).addDropdown((dropdown) => {
      dropdown.addOption("all", t("config.filter.all")).addOption("new", t("config.filter.new")).addOption("due", t("config.filter.due"));
      dropdown.setValue(this.config.filter);
      dropdown.onChange((value) => {
        this.config.filter = value;
      });
    });
    new import_obsidian3.Setting(contentEl).setName(t("config.order")).setDesc(t("config.orderDesc")).addDropdown((dropdown) => {
      dropdown.addOption("sequential", t("config.order.sequential")).addOption("random", t("config.order.random"));
      dropdown.setValue(this.config.order);
      dropdown.onChange((value) => {
        this.config.order = value;
      });
    });
    new import_obsidian3.Setting(contentEl).addButton((btn) => btn.setButtonText(t("config.cancel")).setCta().onClick(() => this.close())).addButton((btn) => btn.setButtonText(t("config.start")).setCta().onClick(() => {
      if (this.onSubmit) {
        this.onSubmit(this.config);
      }
      this.close();
    }));
  }
  onClose() {
    const { contentEl } = this;
    contentEl.empty();
  }
};

// learning/LearningView.ts
var import_obsidian4 = require("obsidian");

// learning/LearningSession.ts
var LearningSession = class {
  constructor(dataManager, config) {
    this.dataManager = dataManager;
    this.config = config;
    this.cards = [];
    this.currentIndex = 0;
    this.sessionStartTime = Date.now();
    this.results = [];
  }
  /**
   * Инициализирует сессию обучения (аналог запрошенного startSession).
   * Формирует очередь карточек: фильтрует по конфигурации (new/due/all)
   * и сортирует (random/sequential), затем сбрасывает прогресс и результаты.
   * @returns Promise, который разрешается массивом карточек, отобранных для сессии
   * @throws Error, если коллекция из конфигурации не найдена
   */
  async initialize() {
    const collection = this.dataManager.getCollection(this.config.collectionId);
    if (!collection) {
      console.error("\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430:", this.config.collectionId);
      throw new Error(t("learning.error.collectionNotFound", { id: this.config.collectionId }));
    }
    let filtered = [...collection.cards];
    if (this.config.filter === "new") {
      filtered = filtered.filter((card) => card.stats.repetitions === 0);
    } else if (this.config.filter === "due") {
      const now = Date.now();
      filtered = filtered.filter((card) => card.stats.dueDate <= now);
    }
    if (this.config.order === "random") {
      this.shuffleArray(filtered);
    } else {
    }
    this.cards = filtered;
    this.currentIndex = 0;
    this.results = [];
    return this.cards;
  }
  /**
   * Возвращает текущую карточку очереди без перехода к следующей.
   * Поток сессии: initialize → nextCard → показ вопроса → показ ответа →
   * recordResult + moveToNext → nextCard → ... → complete.
   * @returns текущий объект Flashcard или null, если очередь исчерпана
   */
  nextCard() {
    if (this.currentIndex >= this.cards.length) {
      return null;
    }
    const card = this.cards[this.currentIndex];
    return card;
  }
  hasNext() {
    return this.currentIndex < this.cards.length;
  }
  /**
   * Записывает оценку ответа пользователя (часть потока rateCard).
   * Результаты накапливаются в памяти и применяются к статистике
   * карточек при завершении сессии (complete).
   * @param cardId - идентификатор оценённой карточки
   * @param quality - оценка качества ответа: 0 (Сложно), 1 (Нормально), 2 (Легко)
   * @returns ничего (void)
   */
  recordResult(cardId, quality, newlyLearned = false) {
    this.results.push({
      cardId,
      quality,
      timestamp: Date.now(),
      newlyLearned
    });
  }
  /**
   * Переводит указатель очереди на следующую карточку (вторая часть rateCard).
   * Вызывается после recordResult, чтобы nextCard вернул следующую карточку.
   * @returns ничего (void)
   */
  moveToNext() {
    this.currentIndex++;
  }
  /**
   * Завершает сессию обучения и фиксирует её результаты.
   * Подсчитывает число просмотренных и выученных карточек и логирует
   * сессию в историю через DataManager (обновление статистики карточек
   * выполняется в LearningView — см. известный долг в KODA.md).
   * @returns Promise, который разрешается после записи записи сессии в историю
   */
  async complete() {
    const reviewedCardIds = Array.from(new Set(this.results.map((r) => r.cardId)));
    const learnedCardIds = Array.from(
      new Set(this.results.filter((r) => r.newlyLearned).map((r) => r.cardId))
    );
    await this.dataManager.logSession(
      this.config.collectionId,
      reviewedCardIds,
      learnedCardIds
    );
  }
  getProgress() {
    return {
      current: this.currentIndex + 1,
      total: this.cards.length
    };
  }
  /**
   * Возвращает карточки, отобранные для сессии.
   * Используется для расчёта оставшихся повторений на экране итогов.
   */
  getCards() {
    return this.cards;
  }
  getStats() {
    const hardCount = this.results.filter((r) => r.quality === 0).length;
    const goodCount = this.results.filter((r) => r.quality === 1).length;
    const easyCount = this.results.filter((r) => r.quality === 2).length;
    return {
      totalCards: this.cards.length,
      studiedCount: this.results.length,
      hardCount,
      goodCount,
      easyCount
    };
  }
  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }
};

// learning/SpacedRepetition.ts
var SpacedRepetition = class {
  /**
   * Вычисляет новую статистику карточки по адаптации алгоритма SM-2.
   *
   * Логика адаптации: вместо оригинальной шкалы качества 0–5 используется
   * трёхбалльная шкала (0=Сложно, 1=Нормально, 2=Легко), а формула easeFactor
   * пересчитана под диапазон 0–2:
   *   EF = max(1.3, EF + (0.1 - (2 - q) * (0.08 + (2 - q) * 0.02)))
   * Интервал растёт по классической схеме SM-2: 1 → 6 → interval * EF дней.
   * Оценка «Сложно» сбрасывает прогресс (repetitions = 0, интервал = 1 день).
   * Статус 'learned' присваивается при repetitions >= 5.
   *
   * @param current - текущая статистика карточки до оценки
   * @param quality - оценка качества ответа: 0 (Сложно), 1 (Нормально), 2 (Легко)
   * @returns новый объект CardStatistics с обновлёнными интервалом,
   *   easeFactor, повторениями, датой следующего повторения и статусом
   */
  static calculate(current, quality) {
    let { interval, easeFactor, repetitions } = current;
    if (quality === 0) {
      repetitions = 0;
      interval = 1;
    } else {
      if (repetitions === 0) interval = 1;
      else if (repetitions === 1) interval = 6;
      else interval = Math.round(interval * easeFactor);
      repetitions += 1;
    }
    easeFactor = Math.max(1.3, easeFactor + (0.1 - (2 - quality) * (0.08 + (2 - quality) * 0.02)));
    const dueDate = Date.now() + interval * 24 * 60 * 60 * 1e3;
    const status = repetitions >= 5 ? "learned" : repetitions > 0 ? "review" : "learning";
    const updated = {
      ...current,
      interval,
      easeFactor,
      repetitions,
      dueDate,
      lastReviewed: Date.now(),
      status
    };
    return updated;
  }
};

// learning/LearningView.ts
var LEARNING_VIEW = "qa-learner-learning-view";
var DEFAULT_UI_SETTINGS = {
  acrylicBackground: false,
  panelOpacity: 0,
  colorScheme: "neon",
  // Цвета неона по умолчанию берутся из темы, а не из жёсткого hex:
  // color picker в настройках показывает тот же акцентный цвет
  timerNeonColor: "var(--interactive-accent)",
  eyeNeonColor: "var(--interactive-accent)",
  toggleAnswerHotkey: { key: "ArrowUp", alt: false, ctrl: false, shift: false, meta: false }
};
var LearningView = class extends import_obsidian4.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.session = null;
    this.currentCard = null;
    this.state = "question";
    /** Ответ на всю ширину окна (переключается кнопкой рядом с глазом) */
    this.answerFullWidth = false;
    /** Кнопки оценки для визуальной подсветки при нажатии клавиш */
    this.ratingButtons = { 0: null, 1: null, 2: null };
    // Таймер сессии
    this.timerInterval = null;
    this.sessionStartTime = 0;
    /** Защита от двойной обработки оценки при быстром клике/повторе клавиши. */
    this.ratingInProgress = false;
    /** Компонент, владеющий Markdown-рендером ответа. */
    this.answerRenderComponent = null;
    /** Токен отмены устаревшего асинхронного рендера ответа. */
    this.answerRenderToken = 0;
  }
  getViewType() {
    return LEARNING_VIEW;
  }
  getDisplayText() {
    return t("learning.viewTitle");
  }
  getIcon() {
    return "brain";
  }
  async onOpen() {
    const container = this.containerEl.children[1];
    container.empty();
    container.addClass("qa-learning-view");
    const ui = this.getUiSettings();
    const hudEl = container.createDiv("qa-learning-hud");
    const hudLeftEl = hudEl.createDiv("qa-learning-hud-left");
    this.hudProgressEl = hudLeftEl.createDiv({ cls: "qa-learning-hud-progress", text: "0/0" });
    const closeBtn = hudLeftEl.createEl("button", {
      text: "\u2715",
      cls: "qa-learning-close-btn",
      attr: { "aria-label": t("learning.exit") }
    });
    closeBtn.onclick = () => this.exitLearning();
    this.hudTimerEl = hudLeftEl.createDiv({ cls: "qa-learning-hud-timer", text: "\u23F1 00:00" });
    this.hudProgressBarTrackEl = hudEl.createDiv("qa-learning-hud-progressbar");
    this.hudProgressBarFillEl = this.hudProgressBarTrackEl.createDiv("qa-learning-hud-progressbar-fill");
    this.hudProgressBarFillEl.style.width = "0%";
    this.hudProgressPercentEl = hudEl.createDiv({ cls: "qa-learning-hud-progress-percent", text: "0%" });
    this.toggleAnswerBtn = hudEl.createEl("button", {
      cls: "qa-learning-toggle-answer-btn",
      attr: { "aria-label": t("learning.showAnswer") }
    });
    this.setToggleAnswerButton(false);
    this.toggleAnswerBtn.hide();
    this.toggleAnswerBtn.onclick = () => this.toggleAnswer();
    this.fullscreenBtn = hudEl.createEl("button", {
      cls: "qa-learning-fullscreen-btn",
      attr: { "aria-label": t("learning.fullscreen") }
    });
    this.setFullscreenButton(false);
    this.fullscreenBtn.onclick = () => this.toggleFullscreen();
    const hotkeyHandler = (e) => this.handleHotkey(e);
    document.addEventListener("keydown", hotkeyHandler);
    this.register(() => document.removeEventListener("keydown", hotkeyHandler));
    const ratingKeyHandler = (e) => this.handleRatingKey(e);
    document.addEventListener("keydown", ratingKeyHandler);
    this.register(() => document.removeEventListener("keydown", ratingKeyHandler));
    this.questionAreaEl = container.createDiv("qa-learning-question-area");
    this.answerAreaEl = container.createDiv("qa-learning-answer-area");
    this.ratingBarEl = container.createDiv("qa-learning-rating-bar");
    this.applyRatingBarStyle(ui);
    this.renderRatingButtons();
    this.ratingBarEl.hide();
    this.renderIdle();
    this.register(onAppEvent(this.app, LANGUAGE_CHANGED, () => this.refreshLanguage()));
  }
  async onClose() {
    this.stopTimer();
    this.unloadAnswerRender();
  }
  /**
   * Возвращает настройки UI режима обучения с подстановкой дефолтов.
   */
  getUiSettings() {
    var _a;
    const ui = (_a = this.plugin.settings) == null ? void 0 : _a.learningUi;
    return { ...DEFAULT_UI_SETTINGS, ...ui };
  }
  /**
   * Применяет к панели оценки настройки: акриловый фон, прозрачность,
   * цветовую схему (неон/монохром) — через CSS-классы и inline-переменную.
   * Также задаёт цвет неона таймера из настроек.
   */
  applyRatingBarStyle(ui) {
    var _a;
    this.ratingBarEl.toggleClass("qa-rating-acrylic", ui.acrylicBackground);
    this.ratingBarEl.toggleClass("qa-rating-monochrome", ui.colorScheme === "monochrome");
    this.ratingBarEl.style.setProperty("--qa-rating-bg-opacity", String(ui.panelOpacity / 100));
    const container = this.containerEl.children[1];
    container.style.setProperty("--qa-timer-neon-color", (_a = ui.timerNeonColor) != null ? _a : DEFAULT_UI_SETTINGS.timerNeonColor);
  }
  /**
   * Активно ли именно это окно обучения. Глобальные обработчики клавиш
   * не должны срабатывать, когда фокус в редакторе другой вкладки или
   * открыто модальное окно.
   */
  isViewActive() {
    return this.app.workspace.activeLeaf === this.leaf && !document.querySelector(".modal-container");
  }
  /**
   * Обновляет тексты после смены языка интерфейса.
   */
  refreshLanguage() {
    var _a, _b, _c;
    const closeBtn = this.containerEl.querySelector(".qa-learning-close-btn");
    closeBtn == null ? void 0 : closeBtn.setAttribute("aria-label", t("learning.exit"));
    this.toggleAnswerBtn.setAttribute(
      "aria-label",
      this.state === "answer" ? t("learning.hideAnswer") : t("learning.showAnswer")
    );
    this.fullscreenBtn.setAttribute("aria-label", t("learning.fullscreen"));
    (_a = this.ratingButtons[0]) == null ? void 0 : _a.setText(t("learning.rating.hard"));
    (_b = this.ratingButtons[1]) == null ? void 0 : _b.setText(t("learning.rating.good"));
    (_c = this.ratingButtons[2]) == null ? void 0 : _c.setText(t("learning.rating.easy"));
    if (!this.currentCard) {
      this.renderIdle();
    }
  }
  /**
   * Выгружает компонент Markdown-рендера ответа и отменяет
   * незавершённый асинхронный рендер.
   */
  unloadAnswerRender() {
    var _a;
    this.answerRenderToken++;
    (_a = this.answerRenderComponent) == null ? void 0 : _a.unload();
    this.answerRenderComponent = null;
  }
  /**
   * Устанавливает состояние кнопки-глаза: только иконка eye/eye-off.
   */
  setToggleAnswerButton(answerShown) {
    this.toggleAnswerBtn.empty();
    (0, import_obsidian4.setIcon)(this.toggleAnswerBtn, answerShown ? "eye-off" : "eye");
    this.toggleAnswerBtn.setAttribute(
      "aria-label",
      answerShown ? t("learning.hideAnswer") : t("learning.showAnswer")
    );
  }
  /**
   * Устанавливает иконку кнопки полноэкранного режима:
   * maximize — развернуть, minimize — свернуть.
   */
  setFullscreenButton(isFullscreen) {
    this.fullscreenBtn.empty();
    (0, import_obsidian4.setIcon)(this.fullscreenBtn, isFullscreen ? "minimize" : "maximize");
  }
  /**
   * Переключает полноэкранный режим ответа:
   * - по умолчанию — ширину ответа (обычная 800px ↔ 100% ширины окна);
   * - при включённой настройке answerFullscreenApi — Fullscreen API
   *   (разворачивается контейнер view на весь экран).
   */
  async toggleFullscreen() {
    var _a;
    const useFullscreenApi = (_a = this.getUiSettings().answerFullscreenApi) != null ? _a : false;
    if (useFullscreenApi) {
      try {
        const container = this.containerEl.children[1];
        if (document.fullscreenElement) {
          await document.exitFullscreen();
          this.setFullscreenButton(false);
        } else {
          await container.requestFullscreen();
          this.setFullscreenButton(true);
        }
      } catch (error) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0430:", error);
        new import_obsidian4.Notice(t("learning.notice.fullscreenError", { error: error.message }));
      }
      return;
    }
    this.answerFullWidth = !this.answerFullWidth;
    this.answerAreaEl.toggleClass("qa-learning-fullwidth", this.answerFullWidth);
    this.setFullscreenButton(this.answerFullWidth);
  }
  /**
   * Проверяет нажатие горячей клавиши показа/скрытия ответа
   * (настраивается в настройках, по умолчанию стрелка вверх).
   */
  handleHotkey(e) {
    var _a;
    if (!this.currentCard || !this.isViewActive()) return;
    if (e.repeat) return;
    const target = e.target;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
      return;
    }
    const hotkey = (_a = this.getUiSettings().toggleAnswerHotkey) != null ? _a : DEFAULT_UI_SETTINGS.toggleAnswerHotkey;
    if (e.code === hotkey.key && e.altKey === hotkey.alt && e.ctrlKey === hotkey.ctrl && e.shiftKey === hotkey.shift && e.metaKey === hotkey.meta) {
      e.preventDefault();
      void this.toggleAnswer();
    }
  }
  /**
   * Обрабатывает клавиши оценки карточки по выбранному пресету:
   * 'arrows' — ←/↓/→, 'asd' — A/S/D, 'custom' — клавиши из настроек,
   * 'disabled' — оценка с клавиатуры выключена.
   */
  handleRatingKey(e) {
    var _a;
    if (!this.currentCard || !this.session || !this.isViewActive()) return;
    if (e.repeat || this.ratingInProgress) return;
    const target = e.target;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
      return;
    }
    const ui = this.getUiSettings();
    const preset = (_a = ui.ratingKeyPreset) != null ? _a : "arrows";
    if (preset === "disabled") return;
    let quality = null;
    if (preset === "arrows") {
      if (e.code === "ArrowLeft") quality = 0;
      else if (e.code === "ArrowDown") quality = 1;
      else if (e.code === "ArrowRight") quality = 2;
    } else if (preset === "asd") {
      if (e.code === "KeyA") quality = 0;
      else if (e.code === "KeyS") quality = 1;
      else if (e.code === "KeyD") quality = 2;
    } else if (preset === "custom") {
      const keys = ui.customRatingKeys;
      if (keys) {
        if (e.code === keys.hard) quality = 0;
        else if (e.code === keys.good) quality = 1;
        else if (e.code === keys.easy) quality = 2;
      }
    }
    if (quality !== null) {
      e.preventDefault();
      this.flashRatingButton(quality);
      void this.handleRating(quality);
    }
  }
  /**
   * Экран ожидания: сессия не начата.
   */
  renderIdle() {
    this.unloadAnswerRender();
    this.currentCard = null;
    this.hudProgressEl.setText("0/0");
    this.setProgress(0);
    this.hudTimerEl.setText("\u23F1 00:00");
    this.ratingBarEl.hide();
    this.toggleAnswerBtn.hide();
    this.questionAreaEl.empty();
    this.questionAreaEl.createEl("p", {
      text: t("learning.idle"),
      cls: "qa-learning-idle-text"
    });
    const startBtn = this.questionAreaEl.createEl("button", {
      text: t("learning.start"),
      cls: "mod-cta qa-learning-start-btn"
    });
    startBtn.onclick = () => this.openConfigModal();
    this.answerAreaEl.empty();
  }
  /**
   * Открывает модалку конфигурации сессии (выбор коллекции, фильтр, порядок).
   */
  openConfigModal() {
    const dataManager = this.plugin.dataManager;
    const collections = dataManager.getAllCollections();
    if (collections.length === 0) {
      new import_obsidian4.Notice(t("learning.notice.noCollections"));
      return;
    }
    const modal = new LearningConfigModal(this.app, collections);
    modal.on_submit = async (config) => {
      await this.startSession(config);
    };
    modal.open();
  }
  /**
   * Запускает сессию обучения по конфигурации.
   * Вызывается извне (команда, CollectionView) или из экрана ожидания.
   */
  async startSession(config) {
    try {
      const dataManager = this.plugin.dataManager;
      this.session = new LearningSession(dataManager, config);
      const cards = await this.session.initialize();
      if (cards.length === 0) {
        this.session = null;
        this.stopTimer();
        this.renderIdle();
        new import_obsidian4.Notice(t("learning.notice.noCards"));
        return;
      }
      this.startTimer();
      this.ratingBarEl.show();
      this.renderCard(cards[0]);
    } catch (error) {
      console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u0441\u0435\u0441\u0441\u0438\u0438:", error);
      new import_obsidian4.Notice(t("learning.notice.sessionError", { error: error.message }));
    }
  }
  /**
   * Отрисовывает текущую карточку: вопрос как заголовок, кнопка-глаз
   * в правом верхнем углу. Кнопки оценки не трогаем — они всегда видны.
   */
  renderCard(card) {
    this.unloadAnswerRender();
    this.currentCard = card;
    this.state = "question";
    this.answerAreaEl.empty();
    this.questionAreaEl.empty();
    const questionEl = this.questionAreaEl.createDiv("qa-learning-question");
    questionEl.setText(card.question);
    this.setToggleAnswerButton(false);
    this.toggleAnswerBtn.show();
    this.updateProgress();
    this.answerAreaEl.scrollTop = 0;
  }
  /**
   * Переключает показ/скрытие ответа (кнопка-глаз в правом верхнем углу).
   * Только просмотр: на статистику и оценку не влияет.
   */
  async toggleAnswer() {
    if (!this.currentCard) return;
    if (this.state === "question") {
      await this.showAnswer();
    } else {
      this.hideAnswer();
    }
  }
  /**
   * Показывает ответ: чистый рендер markdown из заметки-ответа на всю ширину
   * окна (поддерживает картинки, видео, аудио) без дополнительных обёрток.
   */
  async showAnswer() {
    if (!this.currentCard) return;
    this.unloadAnswerRender();
    const token = this.answerRenderToken;
    this.setToggleAnswerButton(true);
    this.answerAreaEl.empty();
    try {
      const file = this.app.vault.getFileByPath(this.currentCard.answerNotePath);
      if (!file) {
        throw new Error(t("learning.error.answerFileNotFound", { path: this.currentCard.answerNotePath }));
      }
      const content = await this.app.vault.read(file);
      if (token !== this.answerRenderToken) return;
      const component = new import_obsidian4.Component();
      component.load();
      this.answerRenderComponent = component;
      await import_obsidian4.MarkdownRenderer.render(
        this.app,
        content,
        this.answerAreaEl,
        this.currentCard.answerNotePath,
        component
      );
      if (token !== this.answerRenderToken) {
        component.unload();
        if (this.answerRenderComponent === component) {
          this.answerRenderComponent = null;
        }
        return;
      }
      this.state = "answer";
    } catch (error) {
      if (token !== this.answerRenderToken) return;
      console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043E\u0442\u0432\u0435\u0442\u0430:", error);
      this.answerAreaEl.setText(t("learning.error.answerLoad", { error: error.message }));
      this.state = "answer";
    }
  }
  /**
   * Скрывает ответ и возвращает карточку в состояние вопроса.
   */
  hideAnswer() {
    if (!this.currentCard) return;
    this.state = "question";
    this.renderCard(this.currentCard);
  }
  /**
   * Кнопки оценки: фиксированные внизу экрана, без общего фрейма,
   * только неоновое свечение самих кнопок. Создаются один раз в onOpen
   * и остаются активными в любой момент сессии.
   */
  renderRatingButtons() {
    this.ratingBarEl.empty();
    const hardBtn = this.ratingBarEl.createEl("button", {
      text: t("learning.rating.hard"),
      cls: "qa-neon-btn qa-neon-hard"
    });
    hardBtn.onclick = () => this.handleRating(0);
    const goodBtn = this.ratingBarEl.createEl("button", {
      text: t("learning.rating.good"),
      cls: "qa-neon-btn qa-neon-good"
    });
    goodBtn.onclick = () => this.handleRating(1);
    const easyBtn = this.ratingBarEl.createEl("button", {
      text: t("learning.rating.easy"),
      cls: "qa-neon-btn qa-neon-easy"
    });
    easyBtn.onclick = () => this.handleRating(2);
    this.ratingButtons = { 0: hardBtn, 1: goodBtn, 2: easyBtn };
  }
  /**
   * Визуальная обратная связь при оценке с клавиатуры:
   * соответствующая кнопка загорается на 180 мс (класс qa-neon-flash).
   */
  flashRatingButton(quality) {
    const btn = this.ratingButtons[quality];
    if (!btn) return;
    btn.addClass("qa-neon-flash");
    window.setTimeout(() => btn.removeClass("qa-neon-flash"), 180);
  }
  /**
   * Обрабатывает оценку: применяет SM-2, сохраняет статистику,
   * переходит к следующей карточке или завершает сессию.
   */
  async handleRating(quality) {
    if (!this.currentCard || !this.session || this.ratingInProgress) return;
    this.ratingInProgress = true;
    try {
      const card = this.currentCard;
      const wasLearned = card.stats.status === "learned" || card.stats.repetitions >= 5;
      const updatedStats = SpacedRepetition.calculate(card.stats, quality);
      card.stats = updatedStats;
      const newlyLearned = !wasLearned && updatedStats.status === "learned";
      this.session.recordResult(card.id, quality, newlyLearned);
      this.session.moveToNext();
      try {
        const dataManager = this.plugin.dataManager;
        await dataManager.updateCardStats(card.id, updatedStats);
      } catch (error) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438:", error);
      }
      const nextCard = this.session.nextCard();
      if (nextCard) {
        this.renderCard(nextCard);
      } else {
        await this.session.complete();
        this.showSessionSummary();
      }
    } finally {
      this.ratingInProgress = false;
    }
  }
  /**
   * Итоги сессии: статистика + кнопки действий.
   */
  showSessionSummary() {
    this.stopTimer();
    this.ratingBarEl.hide();
    this.toggleAnswerBtn.hide();
    this.setProgress(100);
    this.questionAreaEl.empty();
    this.questionAreaEl.createEl("h2", { text: t("learning.summary.title") });
    this.answerAreaEl.empty();
    const summaryEl = this.answerAreaEl.createDiv("qa-session-summary");
    if (this.session) {
      const stats = this.session.getStats();
      const statsContainer = summaryEl.createDiv({ cls: "qa-session-stats" });
      statsContainer.createEl("p", { text: t("learning.summary.total", { count: stats.totalCards }) });
      statsContainer.createEl("p", { text: t("learning.summary.studied", { count: stats.studiedCount }) });
      statsContainer.createEl("p", { text: t("learning.summary.hard", { count: stats.hardCount }) });
      statsContainer.createEl("p", { text: t("learning.summary.good", { count: stats.goodCount }) });
      statsContainer.createEl("p", { text: t("learning.summary.easy", { count: stats.easyCount }) });
      statsContainer.createEl("p", { text: t("learning.summary.time", { time: this.formatElapsed() }) });
      const remainingReps = this.session.getCards().reduce((sum, card) => {
        const reps = card.stats.repetitions;
        return reps < 5 ? sum + (5 - reps) : sum;
      }, 0);
      summaryEl.createDiv({
        cls: "qa-session-progress-msg",
        text: t("learning.summary.remaining", { count: remainingReps })
      });
    }
    const btnContainer = summaryEl.createDiv({ cls: "qa-session-actions" });
    const newSessionBtn = btnContainer.createEl("button", {
      text: t("learning.summary.newSession"),
      cls: "mod-cta"
    });
    newSessionBtn.onclick = () => {
      this.session = null;
      this.openConfigModal();
    };
    this.spawnFireworks(summaryEl);
  }
  /**
   * Запускает CSS-анимацию салюта: 2–5 взрывов в случайных точках вокруг
   * заголовка, из каждой точки разлетаются 16–30 звёздочек случайной формы
   * и цвета. Слой удаляется из DOM после завершения анимации всех взрывов.
   */
  spawnFireworks(container) {
    const PALETTE = [
      "#ffd700",
      "#ff4d4d",
      "#4d96ff",
      "#44ff88",
      "#b44dff",
      "#ff6b9d",
      "#ff8800",
      "#ffffff",
      "#00d4ff",
      "#ff00ff"
    ];
    const fireworksEl = container.createDiv("qa-fireworks");
    const BURST_COUNT = 2 + Math.floor(Math.random() * 4);
    let maxEndTime = 0;
    for (let b = 0; b < BURST_COUNT; b++) {
      const burstX = Math.round(Math.random() * 300 - 150);
      const burstY = Math.round(Math.random() * 300 - 150);
      const burstDelay = Math.random() * 0.8;
      const burstColors = [...PALETTE].sort(() => Math.random() - 0.5).slice(0, 2 + Math.floor(Math.random() * 2));
      const burstEl = fireworksEl.createDiv("qa-firework-burst");
      burstEl.style.setProperty("--bx", `${burstX}px`);
      burstEl.style.setProperty("--by", `${burstY}px`);
      const STAR_COUNT = 16 + Math.floor(Math.random() * 15);
      for (let i = 0; i < STAR_COUNT; i++) {
        const star = burstEl.createDiv("qa-firework-star");
        const angle = Math.random() * Math.PI * 2;
        const distance = 60 + Math.random() * 140;
        star.style.setProperty("--fx", `${Math.round(Math.cos(angle) * distance)}px`);
        star.style.setProperty("--fy", `${Math.round(Math.sin(angle) * distance)}px`);
        star.style.setProperty("--star-color", burstColors[i % burstColors.length]);
        star.classList.add(Math.random() < 0.5 ? "qa-firework-star--circle" : "qa-firework-star--spark");
        const delay = burstDelay + Math.random() * 0.2;
        const duration = 1.6 + Math.random() * 1.2;
        star.style.animationDelay = `${delay.toFixed(2)}s`;
        star.style.animationDuration = `${duration.toFixed(2)}s`;
        maxEndTime = Math.max(maxEndTime, (delay + duration) * 1e3);
      }
    }
    window.setTimeout(() => fireworksEl.remove(), maxEndTime + 200);
  }
  /**
   * Обновляет прогресс в HUD: "3/10" + неоновая полоска.
   */
  updateProgress() {
    if (!this.session) return;
    const progress = this.session.getProgress();
    const done = Math.min(progress.current - 1, progress.total);
    const percent = progress.total > 0 ? Math.round(done / progress.total * 100) : 0;
    this.hudProgressEl.setText(`${done}/${progress.total}`);
    this.setProgress(percent);
  }
  /**
   * Устанавливает заполнение неоновой полоски прогресса и проценты (0–100%).
   */
  setProgress(percent) {
    this.hudProgressBarFillEl.style.width = `${percent}%`;
    this.hudProgressPercentEl.setText(`${percent}%`);
  }
  /**
   * Запускает таймер сессии (обновление раз в секунду).
   */
  startTimer() {
    this.stopTimer();
    this.sessionStartTime = Date.now();
    this.hudTimerEl.setText("\u23F1 00:00");
    this.timerInterval = window.setInterval(() => {
      this.hudTimerEl.setText(`\u23F1 ${this.formatElapsed()}`);
    }, 1e3);
  }
  /**
   * Останавливает таймер сессии.
   */
  stopTimer() {
    if (this.timerInterval !== null) {
      window.clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }
  /**
   * Форматирует прошедшее время сессии как ММ:СС.
   */
  formatElapsed() {
    const sec = Math.floor((Date.now() - this.sessionStartTime) / 1e3);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  /**
   * Выход из режима обучения: закрывает все вкладки LearningView.
   */
  exitLearning() {
    this.stopTimer();
    this.app.workspace.detachLeavesOfType(LEARNING_VIEW);
  }
};

// learning/PreviewView.ts
var import_obsidian5 = require("obsidian");
var PREVIEW_VIEW = "qa-learner-preview-view";
var PreviewView = class extends import_obsidian5.ItemView {
  constructor(leaf, plugin, cards) {
    super(leaf);
    this.plugin = plugin;
    this.cards = [];
    this.currentIndex = 0;
    this.showingAnswer = false;
    this.fullscreen = false;
    this.answerRenderComponent = null;
    this.answerRenderToken = 0;
    if (cards) {
      this.cards = cards;
    }
  }
  getViewType() {
    return PREVIEW_VIEW;
  }
  getDisplayText() {
    return t("preview.viewTitle");
  }
  getIcon() {
    return "eye";
  }
  /**
   * Возвращает цвет неона из настроек (fallback — акцентный цвет темы).
   */
  getNeonColor() {
    var _a, _b;
    return (_b = (_a = this.plugin.settings.learningUi) == null ? void 0 : _a.previewNeonColor) != null ? _b : "var(--interactive-accent)";
  }
  /**
   * Поведение кнопки «Показать ответ» при перелистывании карточек:
   * 'toggle' (по умолчанию) — ответ скрывается при смене карточки,
   * 'persistent' — состояние кнопки сохраняется для всех карточек.
   */
  getAnswerBehavior() {
    var _a, _b;
    return (_b = (_a = this.plugin.settings.learningUi) == null ? void 0 : _a.previewAnswerBehavior) != null ? _b : "toggle";
  }
  /**
   * Сохраняет карточки и позицию в состоянии view,
   * чтобы Obsidian мог восстановить просмотр при переключении вкладок
   */
  getState() {
    return {
      cards: this.cards,
      currentIndex: this.currentIndex
    };
  }
  /**
   * Восстанавливает карточки из состояния (передаются через setViewState).
   * setState вызывается Obsidian ДО onOpen, поэтому здесь только сохраняем
   * данные — отрисовку выполняет onOpen через render().
   * При повторном открытии уже существующего leaf onOpen может не вызваться,
   * поэтому после сохранения карточек перерисовываемся явно (render сам
   * проверяет готовность DOM через containerEl.children[1]).
   */
  async setState(state, result) {
    if (state.cards) {
      this.cards = state.cards;
    }
    if (typeof state.currentIndex === "number") {
      this.currentIndex = state.currentIndex;
    }
    await super.setState(state, result);
    this.render();
  }
  async onOpen() {
    const container = this.containerEl.children[1];
    container.empty();
    container.addClass("qa-preview-view");
    const hotkeyHandler = (e) => this.handleHotkey(e);
    document.addEventListener("keydown", hotkeyHandler);
    this.register(() => document.removeEventListener("keydown", hotkeyHandler));
    this.register(onAppEvent(this.app, LANGUAGE_CHANGED, () => this.render()));
    if (this.cards.length === 0) {
      container.createEl("h2", { text: t("preview.title") });
      container.createEl("p", { text: t("preview.noCards") });
      return;
    }
    this.render();
  }
  /**
   * Обрабатывает клавиши режима просмотра: стрелка влево — предыдущая
   * карточка, вправо — следующая, вверх — показать/скрыть ответ.
   * Ввод в полях редактирования не перехватывается.
   */
  handleHotkey(e) {
    if (this.cards.length === 0) return;
    if (e.repeat) return;
    if (this.app.workspace.activeLeaf !== this.leaf) return;
    if (document.querySelector(".modal-container")) return;
    const target = e.target;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
      return;
    }
    if (e.code === "ArrowLeft") {
      e.preventDefault();
      if (this.currentIndex > 0) {
        this.currentIndex--;
        if (this.getAnswerBehavior() === "toggle") {
          this.showingAnswer = false;
        }
        this.render();
      }
    } else if (e.code === "ArrowRight") {
      e.preventDefault();
      if (this.currentIndex < this.cards.length - 1) {
        this.currentIndex++;
        if (this.getAnswerBehavior() === "toggle") {
          this.showingAnswer = false;
        }
        this.render();
      }
    } else if (e.code === "ArrowUp") {
      e.preventDefault();
      this.showingAnswer = !this.showingAnswer;
      this.render();
    }
  }
  async onClose() {
    this.unloadAnswerRender();
  }
  unloadAnswerRender() {
    var _a;
    this.answerRenderToken++;
    (_a = this.answerRenderComponent) == null ? void 0 : _a.unload();
    this.answerRenderComponent = null;
  }
  /**
   * Отрисовывает текущую карточку: sticky-панель с неоновыми кнопками,
   * вопрос и ответ (по флагу). Перерисовка целиком — карточек немного,
   * так проще управлять состоянием.
   * Безопасно вызывать в любом состоянии: при пустом списке покажет заглушку.
   */
  render() {
    const container = this.containerEl.children[1];
    this.unloadAnswerRender();
    container.empty();
    if (this.cards.length === 0) {
      container.createEl("h2", { text: t("preview.title") });
      container.createEl("p", { text: t("preview.noCards") });
      return;
    }
    if (this.currentIndex >= this.cards.length) {
      this.currentIndex = this.cards.length - 1;
    }
    if (this.currentIndex < 0) {
      this.currentIndex = 0;
    }
    const card = this.cards[this.currentIndex];
    container.style.setProperty("--qa-preview-neon-color", this.getNeonColor());
    const bodyEl = container.createDiv({ cls: "qa-preview-body" });
    const toolbarEl = bodyEl.createDiv({ cls: "qa-preview-toolbar" });
    const prevBtn = toolbarEl.createEl("button", {
      cls: "qa-preview-neon-btn",
      attr: { "aria-label": t("preview.prev") }
    });
    (0, import_obsidian5.setIcon)(prevBtn, "chevron-left");
    prevBtn.disabled = this.currentIndex === 0;
    prevBtn.onclick = () => {
      this.currentIndex--;
      if (this.getAnswerBehavior() === "toggle") {
        this.showingAnswer = false;
      }
      this.render();
    };
    const showAnswerBtn = toolbarEl.createEl("button", {
      cls: "qa-preview-neon-btn qa-preview-eye-btn",
      attr: { "aria-label": this.showingAnswer ? t("preview.hideAnswer") : t("preview.showAnswer") }
    });
    (0, import_obsidian5.setIcon)(showAnswerBtn, this.showingAnswer ? "eye-off" : "eye");
    showAnswerBtn.onclick = () => {
      this.showingAnswer = !this.showingAnswer;
      this.render();
    };
    const nextBtn = toolbarEl.createEl("button", {
      cls: "qa-preview-neon-btn",
      attr: { "aria-label": t("preview.next") }
    });
    (0, import_obsidian5.setIcon)(nextBtn, "chevron-right");
    nextBtn.disabled = this.currentIndex >= this.cards.length - 1;
    nextBtn.onclick = () => {
      this.currentIndex++;
      if (this.getAnswerBehavior() === "toggle") {
        this.showingAnswer = false;
      }
      this.render();
    };
    toolbarEl.createSpan({
      cls: "qa-preview-progress",
      text: `${this.currentIndex + 1} / ${this.cards.length}`
    });
    const fullscreenBtn = toolbarEl.createEl("button", {
      cls: "qa-preview-neon-btn",
      attr: { "aria-label": this.fullscreen ? t("preview.normalWidth") : t("preview.fullscreen") }
    });
    (0, import_obsidian5.setIcon)(fullscreenBtn, this.fullscreen ? "minimize" : "maximize");
    fullscreenBtn.onclick = () => {
      this.fullscreen = !this.fullscreen;
      this.render();
    };
    const questionEl = bodyEl.createDiv({ cls: "qa-preview-question" });
    questionEl.createEl("strong", { text: t("preview.question") });
    questionEl.createSpan({ text: card.question });
    const answerEl = bodyEl.createDiv({
      cls: this.fullscreen ? "qa-preview-answer-area qa-preview-fullwidth" : "qa-preview-answer-area"
    });
    if (this.showingAnswer) {
      answerEl.createEl("strong", { text: t("preview.answer") });
      const answerBody = answerEl.createDiv({ cls: "qa-preview-answer-content" });
      const file = this.app.vault.getFileByPath(card.answerNotePath);
      if (file) {
        const token = this.answerRenderToken;
        void this.app.vault.read(file).then(async (content) => {
          if (token !== this.answerRenderToken) return;
          const component = new import_obsidian5.Component();
          component.load();
          this.answerRenderComponent = component;
          await import_obsidian5.MarkdownRenderer.render(
            this.app,
            content,
            answerBody,
            card.answerNotePath,
            component
          );
        }).catch((error) => {
          if (token !== this.answerRenderToken) return;
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043E\u0442\u0432\u0435\u0442\u0430:", error);
          answerBody.setText(t("learning.error.answerLoad", {
            error: error instanceof Error ? error.message : String(error)
          }));
        });
      } else {
        answerBody.setText(t("preview.answerFileNotFound", { path: card.answerNotePath || "\u2014" }));
      }
    }
  }
};

// modals/CardEditModal.ts
var import_obsidian6 = require("obsidian");
var CardEditModal = class extends import_obsidian6.Modal {
  constructor(app, card) {
    super(app);
    this.card = card;
  }
  /**
   * Устанавливает колбэк, вызываемый при сохранении изменений.
   * @param callback - функция, принимающая обновлённую карточку
   */
  set onSubmit(callback) {
    this.onSave = callback;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: t("cardEdit.title") });
    let question = this.card.question;
    new import_obsidian6.Setting(contentEl).setName(t("cardEdit.question")).setDesc(t("cardEdit.questionDesc")).addTextArea((textArea) => {
      textArea.setValue(this.card.question).onChange((value) => {
        question = value;
      });
      textArea.inputEl.rows = 4;
      textArea.inputEl.style.width = "100%";
    });
    let answerNotePath = this.card.answerNotePath;
    new import_obsidian6.Setting(contentEl).setName(t("cardEdit.answerNote")).setDesc(t("cardEdit.answerNoteDesc")).addText((text) => {
      text.setValue(this.card.answerNotePath).onChange((value) => {
        answerNotePath = value;
      });
      text.inputEl.style.width = "100%";
    });
    const buttonsEl = contentEl.createDiv({ cls: "qa-modal-buttons" });
    const saveBtn = buttonsEl.createEl("button", {
      text: t("cardEdit.save"),
      cls: "mod-cta"
    });
    saveBtn.onclick = async () => {
      var _a;
      const trimmedQuestion = question.trim();
      if (!trimmedQuestion) {
        new import_obsidian6.Notice(t("cardEdit.error.emptyQuestion"));
        return;
      }
      const normalizedPath = (0, import_obsidian6.normalizePath)(answerNotePath.trim().replace(/\\/g, "/"));
      if (normalizedPath && !this.app.vault.getAbstractFileByPath(normalizedPath)) {
        new import_obsidian6.Notice(t("cardEdit.error.answerNotFound", { path: normalizedPath }));
        return;
      }
      const updated = {
        ...this.card,
        question: trimmedQuestion,
        answerNotePath: normalizedPath
      };
      saveBtn.disabled = true;
      try {
        await ((_a = this.onSave) == null ? void 0 : _a.call(this, updated));
        this.close();
      } catch (error) {
        saveBtn.disabled = false;
        new import_obsidian6.Notice(t("cardEdit.error.save", {
          error: error instanceof Error ? error.message : String(error)
        }));
      }
    };
    const cancelBtn = buttonsEl.createEl("button", { text: t("cardEdit.cancel") });
    cancelBtn.onclick = () => this.close();
  }
  onClose() {
    this.contentEl.empty();
  }
};

// modals/CardDeleteModal.ts
var import_obsidian7 = require("obsidian");
var CardDeleteModal = class extends import_obsidian7.Modal {
  constructor(app, card) {
    super(app);
    this.card = card;
  }
  /**
   * Устанавливает колбэк, вызываемый при подтверждении удаления.
   * @param callback - функция без аргументов, выполняющая удаление карточки
   */
  set onConfirmCallback(callback) {
    this.onConfirm = callback;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: t("cardDelete.title") });
    const questionEl = contentEl.createDiv({ cls: "qa-delete-question" });
    questionEl.createEl("p", { text: t("cardDelete.confirm") });
    questionEl.createEl("blockquote", { text: this.card.question });
    const buttonsEl = contentEl.createDiv({ cls: "qa-modal-buttons" });
    const deleteBtn = buttonsEl.createEl("button", {
      text: t("cardDelete.delete"),
      cls: "mod-warning"
    });
    deleteBtn.onclick = async () => {
      var _a;
      deleteBtn.disabled = true;
      try {
        await ((_a = this.onConfirm) == null ? void 0 : _a.call(this));
        this.close();
      } catch (error) {
        deleteBtn.disabled = false;
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438:", error);
        new import_obsidian7.Notice(t("collection.notice.deleteError", {
          error: error instanceof Error ? error.message : String(error)
        }));
      }
    };
    const cancelBtn = buttonsEl.createEl("button", { text: t("cardDelete.cancel") });
    cancelBtn.onclick = () => this.close();
  }
  onClose() {
    this.contentEl.empty();
  }
};

// modals/ImportModal.ts
var import_obsidian8 = require("obsidian");
var import_obsidian9 = require("obsidian");
var ImportModal = class extends import_obsidian8.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.progressEl = null;
    this.progressFillEl = null;
    this.progressLabelEl = null;
  }
  /**
   * Устанавливает колбэк, вызываемый после успешного импорта
   */
  set onImportedCallback(callback) {
    this.onImported = callback;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    this.modalEl.addClass("qa-import-modal");
    contentEl.createEl("h2", { text: t("import.title") });
    contentEl.createEl("p", {
      text: t("import.desc"),
      cls: "qa-import-desc"
    });
    const buttonsEl = contentEl.createDiv({ cls: "qa-import-buttons" });
    const noteBtn = buttonsEl.createEl("button", { cls: "qa-import-btn" });
    noteBtn.createDiv({ cls: "qa-import-btn-title", text: t("import.fromNote") });
    noteBtn.createDiv({
      cls: "qa-import-btn-desc",
      text: t("import.fromNoteDesc")
    });
    noteBtn.onclick = () => this.pickNote();
    const folderBtn = buttonsEl.createEl("button", { cls: "qa-import-btn" });
    folderBtn.createDiv({ cls: "qa-import-btn-title", text: t("import.fromFolder") });
    folderBtn.createDiv({
      cls: "qa-import-btn-desc",
      text: t("import.fromFolderDesc")
    });
    folderBtn.onclick = () => this.pickFolder();
  }
  /**
   * Открывает встроенный выбор файла Obsidian и обрабатывает выбранную заметку
   */
  pickNote() {
    const modal = new import_obsidian8.Modal(this.app);
    modal.contentEl.createEl("h3", { text: t("import.chooseNote") });
    const input = modal.contentEl.createEl("input", {
      cls: "qa-modal-input",
      attr: { type: "text", placeholder: t("import.notePlaceholder") }
    });
    input.style.width = "100%";
    input.style.marginBottom = "12px";
    const suggestionsEl = modal.contentEl.createDiv({ cls: "qa-import-suggestions" });
    const renderSuggestions = (query) => {
      suggestionsEl.empty();
      const q = query.trim().toLowerCase();
      const files = this.app.vault.getMarkdownFiles().filter((f) => !q || f.path.toLowerCase().includes(q)).slice(0, 20);
      for (const file of files) {
        const item = suggestionsEl.createDiv({ cls: "qa-import-suggestion", text: file.path });
        item.onclick = () => {
          modal.close();
          void this.importFromNote(file);
        };
      }
    };
    input.addEventListener("input", () => renderSuggestions(input.value));
    renderSuggestions("");
    const cancelBtn = modal.contentEl.createEl("button", { text: t("import.cancel") });
    cancelBtn.onclick = () => modal.close();
    modal.open();
    input.focus();
  }
  /**
   * Открывает выбор папки и обрабатывает выбранную папку
   */
  pickFolder() {
    const modal = new import_obsidian8.Modal(this.app);
    modal.contentEl.createEl("h3", { text: t("import.chooseFolder") });
    const input = modal.contentEl.createEl("input", {
      cls: "qa-modal-input",
      attr: { type: "text", placeholder: t("import.folderPlaceholder") }
    });
    input.style.width = "100%";
    input.style.marginBottom = "12px";
    const suggestionsEl = modal.contentEl.createDiv({ cls: "qa-import-suggestions" });
    const folders = /* @__PURE__ */ new Map();
    for (const file of this.app.vault.getMarkdownFiles()) {
      const parent = file.parent;
      if (parent) folders.set(parent.path, parent);
    }
    for (const folder of this.app.vault.getAllLoadedFiles()) {
      if (folder instanceof import_obsidian8.TFolder) folders.set(folder.path, folder);
    }
    const renderSuggestions = (query) => {
      suggestionsEl.empty();
      const q = query.trim().toLowerCase();
      const list = Array.from(folders.values()).filter((f) => !q || f.path.toLowerCase().includes(q)).slice(0, 20);
      for (const folder of list) {
        const item = suggestionsEl.createDiv({ cls: "qa-import-suggestion", text: folder.path });
        item.onclick = () => {
          modal.close();
          void this.importFromFolder(folder);
        };
      }
    };
    input.addEventListener("input", () => renderSuggestions(input.value));
    renderSuggestions("");
    const cancelBtn = modal.contentEl.createEl("button", { text: t("import.cancel") });
    cancelBtn.onclick = () => modal.close();
    modal.open();
    input.focus();
  }
  /**
   * Показывает неоновый прогресс-бар импорта (вместо кнопок выбора).
   * Прогресс обновляется по мере добавления карточек.
   * @param total - общее количество карточек к импорту
   */
  showProgress(total) {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: t("import.importing") });
    this.progressLabelEl = contentEl.createDiv({
      cls: "qa-import-progress-label",
      text: `0 / ${total}`
    });
    const barEl = contentEl.createDiv({ cls: "qa-import-progress-bar" });
    this.progressFillEl = barEl.createDiv({ cls: "qa-import-progress-fill" });
    this.progressFillEl.style.width = "0%";
    this.progressEl = barEl;
  }
  /**
   * Обновляет прогресс-бар импорта
   * @param done - количество обработанных карточек
   * @param total - общее количество карточек
   */
  updateProgress(done, total) {
    if (!this.progressFillEl || !this.progressLabelEl) return;
    const percent = total > 0 ? Math.round(done / total * 100) : 100;
    this.progressFillEl.style.width = `${percent}%`;
    this.progressLabelEl.setText(`${done} / ${total}`);
  }
  /**
   * Импорт из заметки: парсит markdown на пары вопрос/ответ.
   * Вопрос — нумерованный пункт списка (1., 2., ...) или заголовок ###.
   * Для каждого вопроса создаётся отдельная заметка-ответ в технической
   * папке коллекции (Collections/<имя>/): ответы — обычные заметки
   * Obsidian с полным Markdown (картинки, медиа, форматирование),
   * их можно редактировать прямо в хранилище.
   * Название коллекции — первый заголовок # в заметке, иначе имя файла.
   */
  async importFromNote(file) {
    var _a;
    let collection = null;
    const createdPaths = [];
    try {
      const content = await this.app.vault.read(file);
      const pairs = this.parseNote(content);
      if (pairs.length === 0) {
        new import_obsidian8.Notice(t("import.notice.noQuestions"));
        return;
      }
      this.showProgress(pairs.length);
      const rawName = (_a = this.extractTitle(content)) != null ? _a : file.basename;
      const collectionName = sanitizeFileName(rawName, 80) || file.basename;
      collection = await this.plugin.dataManager.createCollection(collectionName);
      const answersFolder = collection.folderPath;
      for (let i = 0; i < pairs.length; i++) {
        const noteName = this.uniqueNoteName(answersFolder, pairs[i].question);
        const notePath = `${answersFolder}/${noteName}.md`;
        const answer = this.rewriteRelativeLinks(
          pairs[i].answer,
          file.path,
          notePath
        );
        await this.app.vault.create(notePath, answer);
        createdPaths.push(notePath);
        await this.plugin.dataManager.addCardToCollection(
          collection.id,
          pairs[i].question,
          notePath
        );
        this.updateProgress(i + 1, pairs.length);
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      await this.finishImport(collection.id, collection.name, pairs.length);
    } catch (error) {
      console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0438\u043C\u043F\u043E\u0440\u0442\u0430 \u0438\u0437 \u0437\u0430\u043C\u0435\u0442\u043A\u0438:", error);
      await this.cleanupFailedImport(collection, createdPaths);
      this.showError(error);
    }
  }
  /**
   * Формирует безопасное имя заметки из текста вопроса:
   * недопустимые в именах файлов символы заменяются на "_".
   * Если заметка с таким именем уже есть в папке — добавляется
   * суффикс _2, _3, ... до уникального имени.
   */
  uniqueNoteName(folderPath, question) {
    const safeName = sanitizeFileName(question, 60) || t("import.defaultQuestionName");
    let candidate = safeName;
    let suffix = 2;
    while (this.app.vault.getAbstractFileByPath(`${folderPath}/${candidate}.md`)) {
      candidate = `${safeName}_${suffix}`;
      suffix++;
    }
    return candidate;
  }
  /**
   * Импорт из папки: каждая заметка в папке (без подпапок) = карточка.
   * Заметки копируются в техническую папку коллекции
   * (Collections/<имя>/) — единый подход с импортом из заметки:
   * все ответы хранятся в технической папке.
   * Название заметки → вопрос, тело заметки → ответ,
   * answerNotePath = путь к скопированной заметке.
   */
  async importFromFolder(folder) {
    let collection = null;
    const createdPaths = [];
    try {
      const notes = folder.children.filter(
        (f) => f instanceof import_obsidian8.TFile && f.extension === "md"
      );
      if (notes.length === 0) {
        new import_obsidian8.Notice(t("import.notice.noNotes"));
        return;
      }
      const collator = new Intl.Collator(getLanguage(), { numeric: true, sensitivity: "base" });
      notes.sort((a, b) => collator.compare(a.basename, b.basename));
      this.showProgress(notes.length);
      const collectionName = sanitizeFileName(folder.name, 80) || folder.name;
      collection = await this.plugin.dataManager.createCollection(collectionName);
      const answersFolder = collection.folderPath;
      for (let i = 0; i < notes.length; i++) {
        const copyName = this.uniqueNoteName(answersFolder, notes[i].basename);
        const copyPath = `${answersFolder}/${copyName}.md`;
        const sourceContent = await this.app.vault.read(notes[i]);
        const copyContent = this.rewriteRelativeLinks(
          sourceContent,
          notes[i].path,
          copyPath
        );
        await this.app.vault.create(copyPath, copyContent);
        createdPaths.push(copyPath);
        await this.plugin.dataManager.addCardToCollection(
          collection.id,
          notes[i].basename,
          copyPath
        );
        this.updateProgress(i + 1, notes.length);
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      await this.finishImport(collection.id, collection.name, notes.length);
    } catch (error) {
      console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0438\u043C\u043F\u043E\u0440\u0442\u0430 \u0438\u0437 \u043F\u0430\u043F\u043A\u0438:", error);
      await this.cleanupFailedImport(collection, createdPaths);
      this.showError(error);
    }
  }
  /**
   * Извлекает название коллекции из содержимого заметки:
   * первый заголовок первого уровня (# Заголовок) без решётки.
   * @returns текст заголовка или null, если заголовка # нет
   */
  extractTitle(content) {
    var _a;
    let inFence = false;
    for (const line of content.split("\n")) {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;
      const match = line.match(/^ {0,3}#\s+(.+)$/);
      if ((_a = match == null ? void 0 : match[1]) == null ? void 0 : _a.trim()) {
        return match[1].trim();
      }
    }
    return null;
  }
  /**
   * Парсит содержимое заметки на пары вопрос/ответ.
   * Вопрос — пункт списка (-, *, +, 1., 2., ...) или заголовок
   * третьего уровня (###). Строки внутри блоков кода игнорируются,
   * а вложенные списки (с отступом 4+ пробела) остаются частью ответа.
   * Ответ — все строки до следующего вопроса в сыром Markdown
   * (подзаголовки ####, списки, цитаты, медиа ![[...]], жирный текст, код).
   * Заголовки ## и прочие строки до первого вопроса — игнорируются.
   */
  parseNote(content) {
    const pairs = [];
    const questionRegex = /^ {0,3}(?:(\d+)[.)]|[-*+]|(###))\s+(.*)$/;
    let current = null;
    let inFence = false;
    for (const line of content.split("\n")) {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence;
        if (current) current.answerLines.push(line);
        continue;
      }
      const match = inFence ? null : line.match(questionRegex);
      if (match) {
        if (current) {
          pairs.push({ question: current.question, answer: current.answerLines.join("\n").trim() });
        }
        const questionText = match[3].trim();
        current = {
          question: questionText,
          answerLines: []
        };
      } else if (current) {
        current.answerLines.push(line);
      }
    }
    if (current) {
      pairs.push({ question: current.question, answer: current.answerLines.join("\n").trim() });
    }
    return pairs.filter((p) => p.question.length > 0);
  }
  /**
   * Переписывает относительные Markdown-ссылки и картинки так, чтобы
   * после переноса заметки в папку коллекции они продолжали работать.
   * Ссылки внутри блоков кода не трогаются.
   */
  rewriteRelativeLinks(content, sourcePath, targetPath) {
    const sourceDir = sourcePath.includes("/") ? sourcePath.slice(0, sourcePath.lastIndexOf("/")) : "";
    const linkRegex = /(!?)\[([^\]]*)\]\(([^)\n]+)\)/g;
    let inFence = false;
    return content.split("\n").map((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;
      return line.replace(linkRegex, (full, bang, label, rawTarget) => {
        let target = rawTarget.trim();
        if (target.startsWith("<")) {
          const end = target.indexOf(">");
          if (end !== -1) target = target.slice(1, end);
        } else {
          target = target.split(/\s+/)[0];
        }
        if (!target || /^(?:[a-z][a-z0-9+.-]*:|#)/i.test(target)) {
          return full;
        }
        let subpath = "";
        const hashIndex = target.indexOf("#");
        if (hashIndex !== -1) {
          subpath = target.slice(hashIndex);
          target = target.slice(0, hashIndex);
        }
        let decoded = target;
        try {
          decoded = decodeURIComponent(target);
        } catch (e) {
        }
        const candidates = [
          (0, import_obsidian9.normalizePath)(
            decoded.startsWith("/") ? decoded.slice(1) : sourceDir ? `${sourceDir}/${decoded}` : decoded
          ),
          (0, import_obsidian9.normalizePath)(decoded)
        ];
        for (const candidate of candidates) {
          const file = this.app.vault.getAbstractFileByPath(candidate);
          if (file instanceof import_obsidian8.TFile) {
            const generated = this.app.fileManager.generateMarkdownLink(
              file,
              targetPath,
              subpath,
              label || void 0
            );
            return `${bang}${generated}`;
          }
        }
        return full;
      });
    }).join("\n");
  }
  /**
   * Откатывает уже созданные файлы и запись коллекции, если импорт
   * упал посередине. Файлы отправляются в корзину Obsidian.
   */
  async cleanupFailedImport(collection, createdPaths) {
    for (const path of createdPaths) {
      const file = this.app.vault.getAbstractFileByPath(path);
      if (file instanceof import_obsidian8.TFile) {
        try {
          await this.app.vault.trash(file, false);
        } catch (error) {
          console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0430\u0442\u0438\u0442\u044C \u0441\u043E\u0437\u0434\u0430\u043D\u043D\u044B\u0439 \u0444\u0430\u0439\u043B:", path, error);
        }
      }
    }
    if (collection) {
      try {
        await this.plugin.dataManager.deleteCollection(collection.id);
      } catch (error) {
        console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0430\u0442\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438:", error);
      }
    }
  }
  /**
   * Показывает ошибку импорта вместо зависшего прогресс-бара.
   */
  showError(error) {
    const message = error instanceof Error ? error.message : String(error);
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: t("import.errorTitle") });
    contentEl.createEl("p", { text: message, cls: "qa-warning-text" });
    const closeBtn = contentEl.createEl("button", { text: t("import.cancel") });
    closeBtn.onclick = () => this.close();
  }
  /**
   * Завершает импорт: уведомление, колбэк обновления UI
   */
  async finishImport(collectionId, name, cardsCount) {
    var _a;
    await this.plugin.dataManager.setActiveCollection(collectionId);
    new import_obsidian8.Notice(t("import.notice.created", { name, count: cardsCount }));
    try {
      await ((_a = this.onImported) == null ? void 0 : _a.call(this, { collectionId, collectionName: name, cardsCount }));
    } catch (error) {
      console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F UI \u043F\u043E\u0441\u043B\u0435 \u0438\u043C\u043F\u043E\u0440\u0442\u0430:", error);
    }
    this.close();
  }
  onClose() {
    this.contentEl.empty();
  }
};

// collections/CollectionView.ts
var COLLECTION_VIEW = "qa-learner-collection-view";
var CollectionView = class extends import_obsidian10.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.cards = [];
    this.pendingAnswers = [];
    /** Флаг debounce для switchToCollection: true, пока идёт переключение */
    this.switching = false;
    /** Обработчик закрытия выпадающего списка коллекций. */
    this.suggestionsCloseHandler = null;
    /** Обработчик закрытия меню управления коллекциями. */
    this.menuCloseHandler = null;
    this.languageListenerAttached = false;
  }
  getViewType() {
    return COLLECTION_VIEW;
  }
  getDisplayText() {
    return t("collection.viewTitle");
  }
  getIcon() {
    return "layers";
  }
  /**
   * Сохраняет состояние view (активную коллекцию) при закрытии/переключении,
   * чтобы Obsidian мог восстановить её при возврате к вкладке
   */
  getState() {
    var _a, _b;
    return {
      collectionId: (_b = (_a = this.plugin.dataManager.getActiveCollection()) == null ? void 0 : _a.id) != null ? _b : null
    };
  }
  /**
   * Восстанавливает состояние view: активирует коллекцию из состояния.
   * Вызывается Obsidian до onOpen, поэтому onOpen отрисует уже нужную коллекцию
   */
  async setState(state, result) {
    if (state.collectionId) {
      await this.plugin.dataManager.setActiveCollection(state.collectionId);
    }
    await super.setState(state, result);
  }
  async onOpen() {
    var _a, _b;
    if (this.suggestionsCloseHandler) {
      document.removeEventListener("click", this.suggestionsCloseHandler);
      this.suggestionsCloseHandler = null;
    }
    if (!this.languageListenerAttached) {
      this.languageListenerAttached = true;
      this.register(onAppEvent(this.app, LANGUAGE_CHANGED, () => {
        void this.onOpen();
      }));
    }
    const container = this.containerEl.children[1];
    container.empty();
    const selectContainer = container.createDiv({ cls: "qa-collection-select-container" });
    selectContainer.createEl("label", { text: t("collection.activeCollection"), cls: "qa-select-label" });
    const searchRow = selectContainer.createDiv({ cls: "qa-collection-search-row" });
    const searchInput = searchRow.createEl("input", {
      cls: "qa-collection-search-input",
      attr: { type: "text", placeholder: t("collection.searchPlaceholder"), autocomplete: "off" }
    });
    const suggestions = searchRow.createDiv({ cls: "qa-collection-suggestions" });
    const createBtn = searchRow.createEl("button", {
      cls: "qa-create-collection-btn",
      attr: { "aria-label": t("collection.createCollection") }
    });
    (0, import_obsidian10.setIcon)(createBtn, "plus");
    createBtn.title = t("collection.createCollection");
    createBtn.onclick = () => this.openCreateCollectionModal();
    const switchCollection = (colId) => this.switchToCollection(colId);
    const renderSuggestions = (query) => {
      var _a2;
      suggestions.empty();
      const collections = this.plugin.dataManager.getAllCollections();
      const q = query.trim().toLowerCase();
      const filtered = q ? collections.filter((col) => col.name.toLowerCase().includes(q)) : collections;
      if (collections.length === 0) {
        suggestions.createDiv({
          cls: "qa-collection-suggestion qa-collection-suggestion-empty",
          text: t("collection.noCollections")
        });
        suggestions.addClass("visible");
        return;
      }
      if (filtered.length === 0) {
        suggestions.createDiv({
          cls: "qa-collection-suggestion qa-collection-suggestion-empty",
          text: t("collection.nothingFound")
        });
        suggestions.addClass("visible");
        return;
      }
      const activeId = (_a2 = this.plugin.dataManager.getActiveCollection()) == null ? void 0 : _a2.id;
      filtered.forEach((col) => {
        const item = suggestions.createDiv({
          cls: `qa-collection-suggestion ${col.id === activeId ? "qa-collection-suggestion-active" : ""}`,
          text: col.name
        });
        item.onclick = async () => {
          searchInput.value = col.name;
          suggestions.removeClass("visible");
          await switchCollection(col.id);
        };
      });
      suggestions.addClass("visible");
    };
    searchInput.addEventListener("input", () => renderSuggestions(searchInput.value));
    searchInput.addEventListener("focus", () => renderSuggestions(searchInput.value));
    searchInput.addEventListener("click", () => renderSuggestions(searchInput.value));
    const closeSuggestions = (e) => {
      if (!searchRow.contains(e.target)) {
        suggestions.removeClass("visible");
      }
    };
    this.suggestionsCloseHandler = closeSuggestions;
    document.addEventListener("click", closeSuggestions);
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const first = suggestions.querySelector(".qa-collection-suggestion:not(.qa-collection-suggestion-empty)");
        if (first) first.click();
      } else if (e.key === "Escape") {
        suggestions.removeClass("visible");
        searchInput.blur();
      }
    });
    this.refreshCollectionDisplay(container);
    const actionsContainer = container.createDiv({ cls: "qa-collection-actions" });
    const mainNeonColor = (_b = (_a = this.plugin.settings.learningUi) == null ? void 0 : _a.mainButtonsNeonColor) != null ? _b : "var(--interactive-accent)";
    actionsContainer.style.setProperty("--qa-main-neon-color", mainNeonColor);
    const statsBtn = actionsContainer.createEl("button", {
      text: t("collection.btnStats"),
      cls: "qa-action-btn qa-neon-btn"
    });
    (0, import_obsidian10.setIcon)(statsBtn, "bar-chart");
    statsBtn.prepend(statsBtn.createSpan({ cls: "qa-btn-icon" }));
    statsBtn.onclick = () => {
      new GlobalStatisticsModal(this.app, this.plugin).open();
    };
    const learnBtn = actionsContainer.createEl("button", {
      text: t("collection.btnLearning"),
      cls: "qa-action-btn qa-neon-btn"
    });
    (0, import_obsidian10.setIcon)(learnBtn, "brain");
    learnBtn.onclick = () => {
      const collections = this.plugin.dataManager.getAllCollections();
      if (collections.length === 0) {
        new import_obsidian10.Notice(t("collection.notice.createCollectionFirst"));
        return;
      }
      const modal = new LearningConfigModal(this.app, collections);
      modal.on_submit = async (config) => {
        const leaf = this.app.workspace.getLeaf(false);
        if (leaf) {
          await leaf.setViewState({ type: LEARNING_VIEW, active: true });
          const view = leaf.view;
          await view.startSession(config);
          new import_obsidian10.Notice(t("collection.notice.sessionStarted"));
        }
      };
      modal.open();
    };
    const browseBtn = actionsContainer.createEl("button", {
      text: t("collection.btnPreview"),
      cls: "qa-action-btn qa-neon-btn"
    });
    (0, import_obsidian10.setIcon)(browseBtn, "eye");
    browseBtn.onclick = async () => {
      const collection = this.plugin.dataManager.getActiveCollection();
      if (!collection || collection.cards.length === 0) {
        new import_obsidian10.Notice(t("collection.notice.noCardsToPreview"));
        return;
      }
      const leaf = this.app.workspace.getLeaf(false);
      if (!leaf) {
        new import_obsidian10.Notice(t("collection.error.openPreviewPanel"));
        return;
      }
      await leaf.setViewState({
        type: PREVIEW_VIEW,
        active: true,
        state: { cards: [...collection.cards], currentIndex: 0 }
      });
      this.app.workspace.revealLeaf(leaf);
    };
    const importBtn = actionsContainer.createEl("button", {
      cls: "qa-action-btn qa-menu-btn qa-neon-btn",
      attr: { "aria-label": t("collection.smartCreate") }
    });
    (0, import_obsidian10.setIcon)(importBtn, "import");
    importBtn.title = t("collection.smartCreate");
    importBtn.onclick = () => {
      const modal = new ImportModal(this.app, this.plugin);
      modal.onImportedCallback = async () => {
        await this.forceRefresh();
      };
      modal.open();
    };
    const menuBtn = actionsContainer.createEl("button", {
      cls: "qa-action-btn qa-menu-btn qa-neon-btn",
      attr: { "aria-label": t("collection.manageCollections") }
    });
    (0, import_obsidian10.setIcon)(menuBtn, "three-horizontal-bars");
    menuBtn.onclick = (e) => {
      e.stopPropagation();
      this.toggleCollectionsMenu(menuBtn);
    };
    const saveBtn = container.createEl("button", { text: t("collection.saveCollection"), cls: "mod-cta qa-save-btn qa-script-btn" });
    saveBtn.style.marginBottom = "15px";
    saveBtn.style.width = "100%";
    saveBtn.style.padding = "10px";
    saveBtn.onclick = async () => {
      const col = this.plugin.dataManager.getActiveCollection();
      if (!col) return new import_obsidian10.Notice(t("collection.noActiveCollection"));
      await this.plugin.dataManager.updateCollection(col);
      new import_obsidian10.Notice(t("collection.notice.savedCards", { count: col.cards.length }));
    };
    const splitView = container.createDiv({ cls: "qa-split-view" });
    const leftPane = splitView.createDiv({ cls: "qa-pane" });
    leftPane.createEl("h3", { text: t("collection.questionsList") });
    this.questionInputEl = leftPane.createEl("textarea", {
      attr: {
        id: "qa-question-input",
        placeholder: t("collection.questionPlaceholder"),
        rows: "4"
      }
    });
    this.questionInputEl.style.width = "100%";
    this.questionInputEl.style.marginBottom = "10px";
    const addQuestionBtn = leftPane.createEl("button", {
      text: t("collection.addQuestion"),
      cls: "mod-cta qa-handwrite-btn qa-script-btn"
    });
    addQuestionBtn.style.marginBottom = "15px";
    addQuestionBtn.addEventListener("click", () => this.addQuestionFromInput());
    leftPane.createEl("h4", { text: t("collection.questions") });
    this.questionsListEl = leftPane.createDiv({
      attr: { id: "qa-questions-list" },
      cls: "qa-list"
    });
    this.questionsListEl.style.minHeight = "300px";
    this.questionsListEl.addEventListener("dragover", (e) => {
      e.preventDefault();
      const afterElement = this.getDragAfterElement(this.questionsListEl, e.clientY);
      const dragging = this.questionsListEl.querySelector(".dragging");
      if (!dragging) return;
      if (afterElement == null) {
        this.questionsListEl.appendChild(dragging);
      } else {
        this.questionsListEl.insertBefore(dragging, afterElement);
      }
    });
    this.questionsListEl.addEventListener("drop", async (e) => {
      e.preventDefault();
      const collection = this.plugin.dataManager.getActiveCollection();
      if (!collection) return;
      const newCards = [];
      const items = this.questionsListEl.querySelectorAll(".qa-question-item");
      items.forEach((itemEl) => {
        const cardId = itemEl.dataset.cardId;
        const card = collection.cards.find((c) => c.id === cardId);
        if (card) newCards.push(card);
      });
      collection.cards = newCards;
      this.cards = [...newCards];
      await this.plugin.dataManager.updateCollection(collection);
      new import_obsidian10.Notice(t("collection.notice.orderSaved"));
    });
    const rightPane = splitView.createDiv({ cls: "qa-pane" });
    const headerContainer = rightPane.createDiv({ cls: "qa-buffer-header" });
    headerContainer.createEl("h3", { text: t("collection.answerBuffer") });
    const helpBtn = headerContainer.createEl("button", {
      cls: "qa-help-btn",
      text: "[?]"
    });
    helpBtn.title = t("collection.howToUse");
    helpBtn.onclick = () => {
      new import_obsidian10.Notice(t("collection.helpNotice"));
    };
    const bufferDropZone = rightPane.createDiv({
      cls: "qa-buffer-drop-zone",
      text: t("collection.dropFilesHere")
    });
    bufferDropZone.style.minHeight = "80px";
    bufferDropZone.style.marginBottom = "15px";
    rightPane.createEl("h4", { text: t("collection.filesInBuffer") });
    this.bufferListEl = rightPane.createDiv({
      attr: { id: "qa-buffer-list" },
      cls: "qa-list"
    });
    this.bufferListEl.style.minHeight = "200px";
    const attachBtn = rightPane.createEl("button", {
      text: t("collection.attachInOrder"),
      cls: "qa-attach-btn"
    });
    attachBtn.addEventListener("click", () => this.attachAnswers());
    this.setupBufferDrop(bufferDropZone);
    this.setupBufferSorting();
    await this.loadCardsForActiveCollection();
    this.renderQuestionsList();
    this.renderBufferList();
    this.refreshCollectionsList();
  }
  async onClose() {
    if (this.suggestionsCloseHandler) {
      document.removeEventListener("click", this.suggestionsCloseHandler);
      this.suggestionsCloseHandler = null;
    }
    if (this.menuCloseHandler) {
      document.removeEventListener("click", this.menuCloseHandler);
      this.menuCloseHandler = null;
    }
  }
  /**
   * Загружает карточки из активной коллекции
   */
  async loadCardsForActiveCollection() {
    var _a, _b;
    const collection = this.plugin.dataManager.getActiveCollection();
    if (!collection) {
      this.cards = [];
      (_a = this.questionsListEl) == null ? void 0 : _a.empty();
      (_b = this.questionsListEl) == null ? void 0 : _b.setText(t("collection.noActiveCollection"));
      return;
    }
    this.cards = [...collection.cards];
    this.pendingAnswers = [...collection.pendingAnswerFiles || []];
  }
  /**
   * Рендерит список вопросов в левой панели
   */
  renderQuestionsList() {
    if (!this.questionsListEl) return;
    this.questionsListEl.empty();
    if (this.cards.length === 0) {
      this.questionsListEl.createDiv({
        cls: "qa-empty-message",
        text: t("collection.noCardsYet")
      });
      return;
    }
    this.cards.forEach((card, index) => {
      var _a;
      const hasAnswer = card.answerNotePath && card.answerNotePath.trim() !== "";
      const item = this.questionsListEl.createDiv({
        cls: `qa-question-item ${hasAnswer ? "has-answer" : "no-answer"}`,
        attr: {
          draggable: "true",
          "data-card-id": card.id,
          "data-index": index.toString()
        }
      });
      item.dataset.cardId = card.id;
      item.addEventListener("dragstart", (e) => {
        item.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", card.id);
        setTimeout(() => item.style.opacity = "0.4", 0);
      });
      item.addEventListener("dragend", () => {
        item.classList.remove("dragging");
        item.style.opacity = "1";
      });
      const dragHandle = item.createSpan({ cls: "qa-drag-handle", text: "[\u2261]" });
      dragHandle.title = t("collection.dragToSort");
      const questionText = item.createSpan({ cls: "qa-question-text" });
      questionText.textContent = card.question;
      const answerInfo = item.createSpan({ cls: "qa-answer-info" });
      if (hasAnswer) {
        answerInfo.textContent = (_a = card.answerNotePath.split("/").pop()) != null ? _a : "";
        answerInfo.title = t("collection.answerPrefix") + card.answerNotePath;
        answerInfo.style.color = "var(--text-accent)";
      } else {
        answerInfo.textContent = "[...]";
        answerInfo.title = t("collection.awaitingAnswer");
        answerInfo.style.color = "var(--text-muted)";
      }
      const editBtn = item.createEl("button", {
        cls: "qa-edit-btn"
      });
      (0, import_obsidian10.setIcon)(editBtn, "pencil");
      editBtn.title = t("collection.editCard");
      editBtn.onclick = (e) => {
        e.stopPropagation();
        this.openCardEditModal(card);
      };
      const deleteBtn = item.createEl("button", {
        cls: "qa-delete-btn"
      });
      (0, import_obsidian10.setIcon)(deleteBtn, "trash");
      deleteBtn.title = t("collection.deleteQuestion");
      deleteBtn.onclick = (e) => {
        e.stopPropagation();
        const modal = new CardDeleteModal(this.app, card);
        modal.onConfirmCallback = async () => {
          await this.deleteCard(card.id);
        };
        modal.open();
      };
    });
  }
  /**
   * Вспомогательный метод для определения элемента, после которого нужно вставить перетаскиваемый элемент
   */
  getDragAfterElement(container, y, selector = ".qa-question-item:not(.dragging)") {
    const draggableElements = Array.from(container.querySelectorAll(selector));
    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset, element: child };
      } else {
        return closest;
      }
    }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
  }
  /**
   * Обновляет список вопросов с принудительной очисткой и перерисовкой
   */
  async refreshQuestionsList() {
    const collection = this.plugin.dataManager.getActiveCollection();
    if (!this.questionsListEl) return;
    if (!collection) {
      this.cards = [];
      this.questionsListEl.setText(t("collection.noActiveCollection"));
      return;
    }
    this.cards = [...collection.cards];
    this.renderQuestionsList();
  }
  /**
   * Рендерит список файлов в буфере
   */
  renderBufferList() {
    if (!this.bufferListEl) return;
    this.bufferListEl.empty();
    if (this.pendingAnswers.length === 0) {
      this.bufferListEl.setText(t("collection.bufferEmpty"));
      return;
    }
    this.pendingAnswers.forEach((file, index) => {
      const item = this.bufferListEl.createDiv({
        cls: "qa-buffer-item",
        attr: {
          "data-index": index.toString(),
          "data-path": file.path,
          draggable: "true"
        }
      });
      const dragHandle = item.createSpan({ cls: "qa-buffer-drag-handle", text: "[\u2261]" });
      dragHandle.title = t("collection.dragToReorder");
      const fileName = item.createSpan({ cls: "qa-buffer-file-name" });
      fileName.textContent = file.name;
      const deleteBtn = item.createEl("button", {
        cls: "qa-buffer-delete-btn"
      });
      (0, import_obsidian10.setIcon)(deleteBtn, "trash");
      deleteBtn.title = t("collection.removeFromBuffer");
      deleteBtn.onclick = (e) => {
        e.stopPropagation();
        this.removeFromBuffer(index);
      };
    });
  }
  /**
   * Настраивает Drag-and-Drop для зоны буфера
   */
  setupBufferDrop(dropZone) {
    dropZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropZone.classList.add("dragover");
    });
    dropZone.addEventListener("dragleave", () => {
      dropZone.classList.remove("dragover");
    });
    dropZone.addEventListener("drop", async (e) => {
      var _a;
      e.preventDefault();
      dropZone.classList.remove("dragover");
      const dropData = (_a = e.dataTransfer) == null ? void 0 : _a.getData("text/plain");
      if (!dropData) {
        new import_obsidian10.Notice(t("collection.notice.noData"));
        return;
      }
      let filePath = "";
      if (dropData.startsWith("obsidian://")) {
        try {
          const url = new URL(dropData);
          const fileParam = url.searchParams.get("file");
          if (fileParam) {
            filePath = fileParam;
          } else {
            new import_obsidian10.Notice(t("collection.notice.noFileParam"));
            return;
          }
        } catch (error) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0430\u0440\u0441\u0438\u043D\u0433\u0430 obsidian URL:", error);
          new import_obsidian10.Notice(t("collection.notice.badObsidianUrl"));
          return;
        }
      } else {
        try {
          const parsed = JSON.parse(dropData);
          filePath = parsed.path || parsed.file || dropData;
        } catch (e2) {
          filePath = dropData.trim();
        }
      }
      if (!filePath) {
        new import_obsidian10.Notice(t("collection.notice.noFilePath"));
        return;
      }
      let file = this.app.vault.getFileByPath(filePath);
      if (!file) {
        let fileName = filePath;
        try {
          fileName = decodeURIComponent(filePath);
        } catch (e2) {
        }
        const allFiles = this.app.vault.getMarkdownFiles();
        const foundFile = allFiles.find((f) => f.name === fileName || f.basename === fileName.replace(".md", ""));
        if (foundFile) {
          file = foundFile;
        } else {
          const fuzzyMatch = allFiles.find((f) => f.name.includes(fileName) || fileName.includes(f.name));
          if (fuzzyMatch) {
            file = fuzzyMatch;
          } else {
            new import_obsidian10.Notice(t("collection.notice.fileNotFound", { name: fileName }));
            return;
          }
        }
      }
      this.addToBuffer(file.path, file.name);
    });
  }
  /**
   * Настраивает сортировку перетаскиванием в буфере
   */
  setupBufferSorting() {
    if (!this.bufferListEl) return;
    const list = this.bufferListEl;
    let draggedItem = null;
    list.addEventListener("dragstart", (e) => {
      var _a, _b, _c;
      const item = (_a = e.target) == null ? void 0 : _a.closest(".qa-buffer-item");
      if (!item) return;
      draggedItem = item;
      item.classList.add("dragging");
      (_c = e.dataTransfer) == null ? void 0 : _c.setData("text/plain", (_b = item.dataset.path) != null ? _b : "");
      if (e.dataTransfer) e.dataTransfer.effectAllowed = "move";
    });
    list.addEventListener("dragover", (e) => {
      if (!draggedItem) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
      const afterElement = this.getDragAfterElement(
        list,
        e.clientY,
        ".qa-buffer-item:not(.dragging)"
      );
      if (afterElement) {
        list.insertBefore(draggedItem, afterElement);
      } else {
        list.appendChild(draggedItem);
      }
    });
    list.addEventListener("drop", (e) => {
      if (!draggedItem) return;
      e.preventDefault();
      draggedItem.classList.remove("dragging");
      draggedItem = null;
      void this.persistBufferOrder();
    });
    list.addEventListener("dragend", () => {
      if (!draggedItem) return;
      draggedItem.classList.remove("dragging");
      draggedItem = null;
      void this.persistBufferOrder();
    });
  }
  /**
   * Сохраняет порядок буфера, прочитанный из DOM после перетаскивания.
   */
  async persistBufferOrder() {
    if (!this.bufferListEl) return;
    const paths = Array.from(this.bufferListEl.querySelectorAll(".qa-buffer-item")).map((el) => el.dataset.path).filter((path) => !!path);
    const byPath = new Map(this.pendingAnswers.map((file) => [file.path, file]));
    const ordered = paths.map((path) => byPath.get(path)).filter((file) => !!file);
    if (ordered.length !== this.pendingAnswers.length) return;
    this.pendingAnswers = ordered;
    try {
      await this.savePendingAnswers();
    } catch (error) {
      console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0431\u0443\u0444\u0435\u0440\u0430:", error);
    }
  }
  /**
   * Добавляет файл в буфер
   */
  addToBuffer(path, name) {
    if (this.pendingAnswers.some((f) => f.path === path)) {
      new import_obsidian10.Notice(t("collection.notice.alreadyInBuffer"));
      return;
    }
    this.pendingAnswers.push({ path, name });
    this.savePendingAnswers();
    this.renderBufferList();
    new import_obsidian10.Notice(t("collection.notice.fileAdded", { name }));
  }
  /**
   * Удаляет файл из буфера по индексу
   */
  removeFromBuffer(index) {
    if (index < 0 || index >= this.pendingAnswers.length) return;
    const removed = this.pendingAnswers.splice(index, 1)[0];
    this.savePendingAnswers();
    this.renderBufferList();
    new import_obsidian10.Notice(t("collection.notice.fileRemoved", { name: removed.name }));
  }
  /**
   * Сохраняет pendingAnswers в коллекцию
   */
  async savePendingAnswers() {
    const collection = this.plugin.dataManager.getActiveCollection();
    if (!collection) return;
    collection.pendingAnswerFiles = this.pendingAnswers;
    await this.plugin.dataManager.updateCollection(collection);
  }
  /**
   * Привязывает ответы из буфера к вопросам по порядку
   */
  async attachAnswers() {
    const collection = this.plugin.dataManager.getActiveCollection();
    if (!collection) {
      new import_obsidian10.Notice(t("collection.noActiveCollection"));
      return;
    }
    const emptyCards = collection.cards.filter(
      (c) => !c.answerNotePath || c.answerNotePath.trim() === ""
    );
    if (emptyCards.length === 0) {
      new import_obsidian10.Notice(t("collection.notice.noEmptyQuestions"));
      return;
    }
    if (this.pendingAnswers.length === 0) {
      new import_obsidian10.Notice(t("collection.notice.bufferEmptyShort"));
      return;
    }
    const minLength = Math.min(emptyCards.length, this.pendingAnswers.length);
    let attachedCount = 0;
    for (let i = 0; i < minLength; i++) {
      const card = emptyCards[i];
      const file = this.pendingAnswers[i];
      await this.plugin.dataManager.updateCard(
        collection.id,
        card.id,
        { answerNotePath: file.path }
      );
      attachedCount++;
    }
    this.pendingAnswers.splice(0, minLength);
    await this.savePendingAnswers();
    await this.loadCardsForActiveCollection();
    this.renderQuestionsList();
    this.renderBufferList();
    new import_obsidian10.Notice(t("collection.notice.attached", { count: attachedCount }));
  }
  /**
   * Открывает модалку редактирования карточки (вопрос + путь к заметке-ответу).
   * При сохранении обновляет оба поля через DataManager.
   */
  openCardEditModal(card) {
    const modal = new CardEditModal(this.app, card);
    modal.onSubmit = async (updated) => {
      const collection = this.plugin.dataManager.getActiveCollection();
      if (!collection) return;
      await this.plugin.dataManager.updateCard(
        collection.id,
        card.id,
        { question: updated.question, answerNotePath: updated.answerNotePath }
      );
      await this.loadCardsForActiveCollection();
      this.renderQuestionsList();
      new import_obsidian10.Notice(t("collection.notice.cardUpdated"));
    };
    modal.open();
  }
  /**
   * Добавляет вопрос из поля ввода
   */
  async addQuestionFromInput() {
    const question = this.questionInputEl.value.trim();
    if (!question) {
      new import_obsidian10.Notice(t("collection.notice.enterQuestion"));
      return;
    }
    const collection = this.plugin.dataManager.getActiveCollection();
    if (!collection) {
      new import_obsidian10.Notice(t("collection.notice.selectOrCreate"));
      return;
    }
    await this.plugin.dataManager.addCardToCollection(collection.id, question, "");
    await this.loadCardsForActiveCollection();
    this.renderQuestionsList();
    this.refreshCollectionDisplay();
    this.questionInputEl.value = "";
    this.questionInputEl.focus();
    new import_obsidian10.Notice(t("collection.notice.questionAdded"));
  }
  /**
   * Удаляет карточку по ID
   */
  async deleteCard(cardId) {
    const collection = this.plugin.dataManager.getActiveCollection();
    if (!collection) return;
    const cardIndex = collection.cards.findIndex((c) => c.id === cardId);
    if (cardIndex === -1) return;
    collection.cards.splice(cardIndex, 1);
    await this.plugin.dataManager.updateCollection(collection);
    this.cards = this.cards.filter((c) => c.id !== cardId);
    this.renderQuestionsList();
    this.refreshCollectionDisplay();
    new import_obsidian10.Notice(t("collection.notice.cardDeleted"));
  }
  /**
   * Обновляет отображение активной коллекции в верхней части view
   */
  refreshCollectionDisplay(container) {
    var _a;
    const targetContainer = container || this.containerEl.children[1];
    const collection = this.plugin.dataManager.getActiveCollection();
    let header = targetContainer.querySelector(".qa-collection-header");
    const actions = targetContainer.querySelector(".qa-collection-actions");
    if (!header) {
      header = targetContainer.createDiv({ cls: "qa-collection-header" });
      if (actions == null ? void 0 : actions.parentElement) {
        actions.parentElement.insertBefore(header, actions);
      }
    }
    header.empty();
    if (collection) {
      header.createEl("h2", {
        cls: "qa-active-collection",
        text: `${collection.name}`
      });
      let countEl = targetContainer.querySelector(".qa-card-count");
      if (!countEl) {
        countEl = targetContainer.createDiv({ cls: "qa-card-count" });
        if (actions == null ? void 0 : actions.parentElement) {
          actions.parentElement.insertBefore(countEl, actions);
        }
      }
      countEl.setText(t("collection.cardCount", { count: collection.cards.length }));
    } else {
      header.createEl("div", {
        cls: "qa-no-collection",
        text: t("collection.noActiveCollection")
      });
      (_a = targetContainer.querySelector(".qa-card-count")) == null ? void 0 : _a.remove();
    }
    this.refreshCollectionSelect();
  }
  /**
   * Обновляет поле поиска коллекций (подставляет имя активной коллекции).
   * Список подсказок рендерится динамически при вводе/фокусе.
   */
  refreshCollectionSelect() {
    const input = this.containerEl.querySelector(".qa-collection-search-input");
    if (!input) return;
    const active = this.plugin.dataManager.getActiveCollection();
    input.value = active ? active.name : "";
  }
  /**
   * Публичный метод для обновления списка коллекций (можно вызывать извне)
   */
  refreshCollectionsList() {
    this.refreshCollectionSelect();
  }
  /**
   * Показывает/скрывает выпадающее меню управления коллекциями.
   * Меню позиционируется под кнопкой; закрытие — клик вне меню или повторный клик.
   */
  toggleCollectionsMenu(anchor) {
    var _a;
    const existing = this.containerEl.querySelector(".qa-collections-menu");
    if (existing) {
      existing.remove();
      if (this.menuCloseHandler) {
        document.removeEventListener("click", this.menuCloseHandler);
        this.menuCloseHandler = null;
      }
      return;
    }
    const menu = this.containerEl.createDiv({ cls: "qa-collections-menu" });
    const activeId = (_a = this.plugin.dataManager.getActiveCollection()) == null ? void 0 : _a.id;
    const addItem = (title, onClick, disabled = false, active = false) => {
      const item = menu.createDiv({
        cls: `qa-menu-item ${active ? "qa-menu-item-active" : ""}`
      });
      item.setText(title);
      if (disabled) {
        item.addClass("qa-menu-item-disabled");
      } else {
        item.onclick = () => {
          menu.remove();
          if (this.menuCloseHandler) {
            document.removeEventListener("click", this.menuCloseHandler);
            this.menuCloseHandler = null;
          }
          onClick();
        };
      }
    };
    addItem(t("collection.menu.create"), () => this.openCreateCollectionModal());
    addItem(
      t("collection.menu.rename"),
      () => this.openRenameCollectionModal(),
      !activeId
    );
    addItem(
      t("collection.menu.delete"),
      () => this.openDeleteCollectionConfirm(),
      !activeId
    );
    const collections = this.plugin.dataManager.getAllCollections();
    if (collections.length > 0) {
      menu.createDiv({ cls: "qa-menu-separator" });
      collections.forEach((col) => {
        addItem(`[\u25C9] ${col.name}`, async () => {
          await this.switchToCollection(col.id);
        }, false, col.id === activeId);
      });
    }
    const rect = anchor.getBoundingClientRect();
    const containerRect = this.containerEl.getBoundingClientRect();
    menu.style.position = "absolute";
    menu.style.top = `${rect.bottom - containerRect.top + 4}px`;
    menu.style.left = `${rect.left - containerRect.left}px`;
    menu.style.zIndex = "1000";
    const closeOnOutsideClick = (e) => {
      if (!menu.contains(e.target) && e.target !== anchor) {
        menu.remove();
        if (this.menuCloseHandler) {
          document.removeEventListener("click", this.menuCloseHandler);
          this.menuCloseHandler = null;
        }
      }
    };
    this.menuCloseHandler = closeOnOutsideClick;
    setTimeout(() => document.addEventListener("click", closeOnOutsideClick), 10);
  }
  /**
   * Модалка создания коллекции: ввод имени, папка создаётся
   * в папке коллекций по умолчанию (как в настройках плагина).
   */
  openCreateCollectionModal() {
    const modal = new import_obsidian10.Modal(this.app);
    modal.contentEl.addClass("qa-modal-content");
    modal.contentEl.createEl("h2", { text: t("collection.createModal.title"), cls: "qa-modal-title" });
    const input = modal.contentEl.createEl("input", {
      cls: "qa-modal-input",
      attr: { type: "text", placeholder: t("collection.createModal.placeholder") }
    });
    input.style.width = "100%";
    input.style.marginBottom = "12px";
    const buttonsEl = modal.contentEl.createDiv({ cls: "qa-modal-buttons" });
    const cancelBtn = buttonsEl.createEl("button", {
      text: t("collection.cancel"),
      cls: "qa-modal-btn-cancel"
    });
    cancelBtn.onclick = () => modal.close();
    const createBtn = buttonsEl.createEl("button", {
      text: t("collection.create"),
      cls: "qa-script-btn qa-modal-btn-create"
    });
    const submit = async () => {
      const name = input.value.trim();
      if (!name) {
        new import_obsidian10.Notice(t("collection.notice.enterCollectionName"));
        return;
      }
      try {
        const created = await this.plugin.dataManager.createCollection(name);
        await this.plugin.dataManager.setActiveCollection(created.id);
        modal.close();
        await this.forceRefresh();
        new import_obsidian10.Notice(t("collection.notice.collectionCreated", { name }));
      } catch (error) {
        new import_obsidian10.Notice(error.message);
      }
    };
    createBtn.onclick = submit;
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submit();
    });
    modal.open();
    input.focus();
  }
  /**
   * Модалка переименования коллекции: меняет имя коллекции и
   * переименовывает её папку в Vault (если папка существует).
   */
  openRenameCollectionModal() {
    const collection = this.plugin.dataManager.getActiveCollection();
    if (!collection) return;
    const modal = new import_obsidian10.Modal(this.app);
    modal.contentEl.createEl("h2", { text: t("collection.renameModal.title") });
    const input = modal.contentEl.createEl("input", {
      cls: "qa-modal-input",
      attr: { type: "text", value: collection.name }
    });
    input.style.width = "100%";
    input.style.marginBottom = "12px";
    const buttonsEl = modal.contentEl.createDiv({ cls: "qa-modal-buttons" });
    const cancelBtn = buttonsEl.createEl("button", { text: t("collection.cancel") });
    cancelBtn.onclick = () => modal.close();
    const renameBtn = buttonsEl.createEl("button", {
      text: t("collection.rename"),
      cls: "mod-cta"
    });
    const submit = async () => {
      const newName = input.value.trim();
      if (!newName) {
        new import_obsidian10.Notice(t("collection.notice.enterNewName"));
        return;
      }
      if (newName === collection.name) {
        modal.close();
        return;
      }
      try {
        await this.plugin.dataManager.renameCollection(collection.id, newName);
        modal.close();
        await this.forceRefresh();
        new import_obsidian10.Notice(t("collection.notice.renamed", { name: newName }));
      } catch (error) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438:", error);
        new import_obsidian10.Notice(t("collection.notice.renameError", { error: error.message }));
      }
    };
    renameBtn.onclick = submit;
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submit();
    });
    modal.open();
    input.focus();
    input.select();
  }
  /**
   * Подтверждение удаления коллекции: удаляет файлы папки коллекции
   * в Vault и запись коллекции из данных плагина (как в настройках).
   */
  openDeleteCollectionConfirm() {
    const collection = this.plugin.dataManager.getActiveCollection();
    if (!collection) return;
    const modal = new import_obsidian10.Modal(this.app);
    modal.contentEl.createEl("h2", { text: t("collection.deleteModal.title") });
    modal.contentEl.createEl("p", {
      text: t("collection.deleteModal.confirm", { name: collection.name })
    });
    const canTrash = this.plugin.dataManager.canTrashCollectionFolder(collection);
    modal.contentEl.createEl("p", {
      text: canTrash ? t("collection.deleteModal.folderWarning", { path: collection.folderPath }) : t("collection.deleteModal.folderKept", { path: collection.folderPath }),
      cls: "qa-warning-text"
    });
    const buttonsEl = modal.contentEl.createDiv({ cls: "qa-modal-buttons" });
    const cancelBtn = buttonsEl.createEl("button", {
      text: t("collection.cancel"),
      cls: "mod-cta"
    });
    cancelBtn.onclick = () => modal.close();
    const deleteBtn = buttonsEl.createEl("button", {
      text: t("collection.delete"),
      cls: "mod-warning"
    });
    deleteBtn.onclick = async () => {
      try {
        await this.plugin.dataManager.deleteCollectionWithFolder(collection.id);
        modal.close();
        await this.forceRefresh();
        new import_obsidian10.Notice(t("collection.notice.collectionDeleted", { name: collection.name }));
      } catch (error) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438:", error);
        new import_obsidian10.Notice(t("collection.notice.deleteError", { error: error.message }));
      }
    };
    modal.open();
  }
  /**
   * Переключает активную коллекцию и полностью обновляет UI.
   * Защищён от двойного клика (debounce): повторный вызов во время
   * выполнения переключения игнорируется.
   * Состояние синхронизируется с dataManager: сначала переключение
   * в данных, затем полная перерисовка из актуальных данных.
   * @param colId - ID коллекции для активации
   */
  async switchToCollection(colId) {
    var _a, _b, _c;
    if (this.switching) return;
    this.switching = true;
    try {
      await this.savePendingAnswers();
      await this.plugin.dataManager.setActiveCollection(colId);
      (_a = this.bufferListEl) == null ? void 0 : _a.empty();
      (_b = this.questionsListEl) == null ? void 0 : _b.empty();
      this.pendingAnswers = [];
      this.cards = [];
      await new Promise((resolve) => setTimeout(resolve, 50));
      this.refreshCollectionDisplay();
      await this.loadCardsForActiveCollection();
      await this.refreshQuestionsList();
      this.renderBufferList();
      const colName = (_c = this.plugin.dataManager.getActiveCollection()) == null ? void 0 : _c.name;
      new import_obsidian10.Notice(t("collection.notice.switched", { name: colName != null ? colName : "" }));
    } finally {
      this.switching = false;
    }
  }
  /**
   * Принудительное обновление всего UI.
   * Всегда перечитывает данные из dataManager (не полагается на кэш),
   * полностью очищает список вопросов, буфер и счётчик перед отрисовкой.
   */
  async forceRefresh() {
    var _a, _b;
    (_a = this.questionsListEl) == null ? void 0 : _a.empty();
    (_b = this.bufferListEl) == null ? void 0 : _b.empty();
    await this.loadCardsForActiveCollection();
    this.refreshCollectionDisplay();
    await this.refreshQuestionsList();
    this.renderBufferList();
  }
};

// modals/UserReadmeModal.ts
var import_obsidian11 = require("obsidian");

// USER_README.md
var USER_README_default = "# Q&A Learner \u2014 \u0441\u043F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F\n\n**Q&A Learner** \u2014 \u043F\u043B\u0430\u0433\u0438\u043D \u0434\u043B\u044F Obsidian, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0432\u0430\u0448\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 \u0432 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \xAB\u0432\u043E\u043F\u0440\u043E\u0441\u2013\u043E\u0442\u0432\u0435\u0442\xBB \u0438 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0438\u0445 \u0437\u0430\u0443\u0447\u0438\u0432\u0430\u0442\u044C \u0441 \u043F\u043E\u043C\u043E\u0449\u044C\u044E \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u044F (\u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C SM-2).\n\n---\n\n## \u0427\u0442\u043E \u0443\u043C\u0435\u0435\u0442 \u043F\u043B\u0430\u0433\u0438\u043D\n\n-  **\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438** \u2014 \u0433\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u043A\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u043F\u043E \u0442\u0435\u043C\u0430\u043C (\u043A\u0430\u0436\u0434\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u2014 \u043F\u0430\u043F\u043A\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435).\n-  **\u0420\u0435\u0436\u0438\u043C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F** \u2014 \u0441\u0435\u0441\u0441\u0438\u0438 \xAB\u0432\u043E\u043F\u0440\u043E\u0441 \u2192 \u043E\u0442\u0432\u0435\u0442 \u2192 \u043E\u0446\u0435\u043D\u043A\u0430\xBB \u0441 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u043E\u043C SM-2: \u043F\u043B\u0430\u0433\u0438\u043D \u0441\u0430\u043C \u0440\u0435\u0448\u0430\u0435\u0442, \u043A\u043E\u0433\u0434\u0430 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u0441\u043D\u043E\u0432\u0430.\n-  **\u0420\u0435\u0436\u0438\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430** \u2014 \u043F\u0440\u043E\u0441\u0442\u043E \u043B\u0438\u0441\u0442\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0431\u0435\u0437 \u0432\u043B\u0438\u044F\u043D\u0438\u044F \u043D\u0430 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443.\n-  **\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430** \u2014 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0437\u0430 \u0434\u0435\u043D\u044C, \u0441\u0435\u0440\u0438\u044F \u0434\u043D\u0435\u0439, \u0433\u0440\u0430\u0444\u0438\u043A\u0438 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438, \u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u043F\u043E \u0441\u0442\u0430\u0442\u0443\u0441\u0430\u043C.\n-  **\u0423\u043C\u043D\u044B\u0439 \u0438\u043C\u043F\u043E\u0440\u0442** \u2014 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u0438\u0437 \u043E\u0434\u043D\u043E\u0439 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 \u0438\u043B\u0438 \u0446\u0435\u043B\u043E\u0439 \u043F\u0430\u043F\u043A\u0438 \u0441 \u0437\u0430\u043C\u0435\u0442\u043A\u0430\u043C\u0438.\n-  **\u0413\u043E\u0440\u044F\u0447\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438** \u2014 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435 \u0431\u0435\u0437 \u043C\u044B\u0448\u0438.\n-  **\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u0432\u0438\u0434\u0430** \u2014 \u043D\u0435\u043E\u043D\u043E\u0432\u044B\u0435 \u0446\u0432\u0435\u0442\u0430, \u0430\u043A\u0440\u0438\u043B\u043E\u0432\u044B\u0439 \u0444\u043E\u043D, \u0446\u0432\u0435\u0442\u043E\u0432\u044B\u0435 \u0441\u0445\u0435\u043C\u044B.\n\n---\n\n## \u041A\u0430\u043A \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E\n\n\u0415\u0441\u0442\u044C \u0442\u0440\u0438 \u0441\u043F\u043E\u0441\u043E\u0431\u0430:\n\n1. **\u0412 \u043E\u043A\u043D\u0435 \u043F\u043B\u0430\u0433\u0438\u043D\u0430** \u2014 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 **\xAB+\xBB** \u0440\u044F\u0434\u043E\u043C \u0441\u043E \u0441\u0442\u0440\u043E\u043A\u043E\u0439 \u043F\u043E\u0438\u0441\u043A\u0430 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439, \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435.\n2. **\u0412 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u043F\u043B\u0430\u0433\u0438\u043D\u0430** \u2014 \u0440\u0430\u0437\u0434\u0435\u043B \xAB\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E\xBB.\n3. **\u0427\u0435\u0440\u0435\u0437 \u041F\u041A\u041C \u043F\u043E \u043F\u0430\u043F\u043A\u0435** \u2014 \u0449\u0451\u043B\u043A\u043D\u0438\u0442\u0435 \u043F\u0440\u0430\u0432\u043E\u0439 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u043C\u044B\u0448\u0438 \u043F\u043E \u043F\u0430\u043F\u043A\u0435 \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0430\u043F\u043A\u0438 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 \u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \xAB\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E \u0438\u0437 \u043F\u0430\u043F\u043A\u0438\xBB.\n\n> \u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u043A\u0430\u043A \u043F\u0430\u043F\u043A\u0430 `Collections/<\u0418\u043C\u044F>` \u0432 \u0432\u0430\u0448\u0435\u043C \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435.\n\n---\n\n## \u041A\u0430\u043A \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438\n\n1. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 Q&A Learner (\u0438\u043A\u043E\u043D\u043A\u0430 \u{1F9E0} \u043D\u0430 \u043B\u0435\u0432\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u0438\u043B\u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \xAB\u041E\u0442\u043A\u0440\u044B\u0442\u044C Q&A Learner\xBB).\n2. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0430\u043A\u0442\u0438\u0432\u043D\u0443\u044E \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u0440\u043E\u043A\u0443 \u043F\u043E\u0438\u0441\u043A\u0430.\n3. \u0412 \u043B\u0435\u0432\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0432\u043E\u043F\u0440\u043E\u0441 \u0432 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u043E\u0435 \u043F\u043E\u043B\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 **\xAB\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441\xBB**.\n4. \u041F\u0440\u0438\u0432\u044F\u0436\u0438\u0442\u0435 \u043E\u0442\u0432\u0435\u0442: \u043F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0443 \u0438\u0437 Obsidian \u0432 \u043F\u0440\u0430\u0432\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C (\u0431\u0443\u0444\u0435\u0440 \u043E\u0442\u0432\u0435\u0442\u043E\u0432) \u0438 \u0441\u0432\u044F\u0436\u0438\u0442\u0435 \u0435\u0451 \u0441 \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u043C \u2014 \u0432\u0440\u0443\u0447\u043D\u0443\u044E \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 **\xAB\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443\xBB**.\n\n\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 = \u0432\u043E\u043F\u0440\u043E\u0441 (\u0442\u0435\u043A\u0441\u0442) + \u043E\u0442\u0432\u0435\u0442 (\u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435). \u041E\u0442\u0432\u0435\u0442 \u043C\u043E\u0436\u0435\u0442 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438, \u0432\u0438\u0434\u0435\u043E, \u0430\u0443\u0434\u0438\u043E \u0438 \u043B\u044E\u0431\u043E\u0439 Markdown.\n\n---\n\n## \u041A\u0430\u043A \u0443\u0447\u0438\u0442\u044C\u0441\u044F\n\n1. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 **\xAB\u{1F9E0} \u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435\xBB** \u0432 \u043E\u043A\u043D\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 (\u0438\u043B\u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \xAB\u041D\u0430\u0447\u0430\u0442\u044C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435\xBB).\n2. \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u0441\u0435\u0441\u0441\u0438\u044E: \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F, \u0444\u0438\u043B\u044C\u0442\u0440 (\u0432\u0441\u0435 / \u043D\u043E\u0432\u044B\u0435 / \u043A \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u044E), \u043F\u043E\u0440\u044F\u0434\u043E\u043A (\u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443 / \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E).\n3. \u0421\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u043D\u0430 \u0432\u043E\u043F\u0440\u043E\u0441 \u2192 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0439\u0442\u0435 \u043E\u0442\u0432\u0435\u0442 \u2192 \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u0439\u0442\u0435 \u0441\u0435\u0431\u044F:\n   - \u{1F534} **\u0421\u043B\u043E\u0436\u043D\u043E** \u2014 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u043A\u043E\u0440\u043E;\n   - \u{1F7E1} **\u041D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E** \u2014 \u0441\u0440\u0435\u0434\u043D\u0438\u0439 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B;\n   - \u{1F7E2} **\u041B\u0435\u0433\u043A\u043E** \u2014 \u0434\u043B\u0438\u043D\u043D\u044B\u0439 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B.\n4. \u041F\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u0438 \u0441\u0435\u0441\u0441\u0438\u0438 \u0432\u044B \u0443\u0432\u0438\u0434\u0438\u0442\u0435 \u0438\u0442\u043E\u0433\u0438 \u0438 \u0441\u0430\u043B\u044E\u0442 \u{1F389}.\n\n\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F **\u0438\u0437\u0443\u0447\u0435\u043D\u043D\u043E\u0439** \u043F\u043E\u0441\u043B\u0435 5 \u0443\u0441\u043F\u0435\u0448\u043D\u044B\u0445 \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0439. \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043A\u0430\u0436\u0434\u043E\u0439 \u043E\u0446\u0435\u043D\u043A\u0438.\n\n---\n\n## \u041A\u0430\u043A \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438\u0437 \u0437\u0430\u043C\u0435\u0442\u043E\u043A/\u043F\u0430\u043F\u043E\u043A\n\n\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 **\xAB\u0418\u043C\u043F\u043E\u0440\u0442\xBB** \u0432 \u043E\u043A\u043D\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439:\n\n- **\u0418\u0437 \u0437\u0430\u043C\u0435\u0442\u043A\u0438** \u2014 \u0432\u043E\u043F\u0440\u043E\u0441\u044B \u0431\u0435\u0440\u0443\u0442\u0441\u044F \u0438\u0437 \u043F\u0443\u043D\u043A\u0442\u043E\u0432 \u0441\u043F\u0438\u0441\u043A\u0430 (`-`, `*`, `1.`) \u0438 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432 `###`, \u043E\u0442\u0432\u0435\u0442\u044B \u2014 \u0432\u0441\u0451 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043C\u0435\u0436\u0434\u0443 \u0432\u043E\u043F\u0440\u043E\u0441\u0430\u043C\u0438. \u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u043E\u0442\u0432\u0435\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u0451\u0442\u0441\u044F \u0441\u0432\u043E\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430.\n- **\u0418\u0437 \u043F\u0430\u043F\u043A\u0438** \u2014 \u043A\u0430\u0436\u0434\u0430\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u0432 \u043F\u0430\u043F\u043A\u0435 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u043E\u0439: \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430 \u2192 \u0432\u043E\u043F\u0440\u043E\u0441, \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u2192 \u043E\u0442\u0432\u0435\u0442. \u0424\u0430\u0439\u043B\u044B \u0441\u043E\u0440\u0442\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u0435\u0441\u0442\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u043E (1, 2, ..., 10, 11).\n\n\u041F\u043E\u0441\u043B\u0435 \u0438\u043C\u043F\u043E\u0440\u0442\u0430 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0441\u043E\u0437\u0434\u0430\u0451\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0438 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439.\n\n---\n\n## \u0413\u043E\u0440\u044F\u0447\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438\n\n| \u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 | \u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E | \u0413\u0434\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C |\n|---|---|---|\n| \u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C/\u0441\u043A\u0440\u044B\u0442\u044C \u043E\u0442\u0432\u0435\u0442 | `\u2191` | \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u2192 \xAB\u0413\u043E\u0440\u044F\u0447\u0430\u044F \u043A\u043B\u0430\u0432\u0438\u0448\u0430 \u043F\u043E\u043A\u0430\u0437\u0430 \u043E\u0442\u0432\u0435\u0442\u0430\xBB |\n| \u041E\u0446\u0435\u043D\u043A\u0430 \xAB\u0421\u043B\u043E\u0436\u043D\u043E\xBB | `\u2190` | \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u2192 \xAB\u041A\u043B\u0430\u0432\u0438\u0448\u0438 \u043E\u0446\u0435\u043D\u043A\u0438 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438\xBB |\n| \u041E\u0446\u0435\u043D\u043A\u0430 \xAB\u041D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\xBB | `\u2193` | \u0442\u043E \u0436\u0435 |\n| \u041E\u0446\u0435\u043D\u043A\u0430 \xAB\u041B\u0435\u0433\u043A\u043E\xBB | `\u2192` | \u0442\u043E \u0436\u0435 |\n\n\u041A\u043B\u0430\u0432\u0438\u0448\u0438 \u043E\u0446\u0435\u043D\u043A\u0438 \u043C\u043E\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043D\u0430 `A/S/D`, \u0437\u0430\u0434\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u0438\u043B\u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C.\n\n---\n\n## \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438\n\n\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 **\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u2192 Q&A Learner** (\u0438\u043B\u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \xAB\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 Q&A\xBB).\n\n### \u041E\u0441\u043D\u043E\u0432\u043D\u044B\u0435\n- **\u041F\u0430\u043F\u043A\u0430 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E** \u2014 \u0433\u0434\u0435 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E `Collections`).\n- **\u0414\u043D\u0435\u0432\u043D\u0430\u044F \u0446\u0435\u043B\u044C** \u2014 \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u0443\u0447\u0438\u0442\u044C \u0432 \u0434\u0435\u043D\u044C (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 10).\n- **\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435/\u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439** \u0438 **\u044D\u043A\u0441\u043F\u043E\u0440\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0432 JSON**.\n\n### \u0420\u0435\u0436\u0438\u043C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F (\u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434)\n- **\u0410\u043A\u0440\u0438\u043B\u043E\u0432\u044B\u0439 \u0444\u043E\u043D \u043F\u0430\u043D\u0435\u043B\u0438 \u043E\u0446\u0435\u043D\u043A\u0438** \u0438 \u0435\u0433\u043E \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C.\n- **\u0426\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0441\u0445\u0435\u043C\u0430** \u043A\u043D\u043E\u043F\u043E\u043A \u043E\u0446\u0435\u043D\u043A\u0438: \u043D\u0435\u043E\u043D \u0438\u043B\u0438 \u043C\u043E\u043D\u043E\u0445\u0440\u043E\u043C.\n- \u0422\u0435\u043A\u0441\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u0432 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0438 \u0438 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u0442\u0435\u043A\u0441\u0442\u043E\u043C \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 Obsidian (\u0440\u0430\u0437\u043C\u0435\u0440 \u0431\u0435\u0440\u0451\u0442\u0441\u044F \u0438\u0437 \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u044B\u0445 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A).\n- **\u0426\u0432\u0435\u0442\u0430 \u043D\u0435\u043E\u043D\u0430**: \u0442\u0430\u0439\u043C\u0435\u0440, \u043A\u043D\u043E\u043F\u043A\u0430-\u0433\u043B\u0430\u0437, \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0446\u0435\u043B\u0438, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438, \u0440\u0435\u0436\u0438\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430, \u043A\u043D\u043E\u043F\u043A\u0438 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u043E\u043A\u043D\u0430, ribbon-\u0438\u043A\u043E\u043D\u043A\u0430. \u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u044B\u0439 \u0446\u0432\u0435\u0442 \u0432\u0430\u0448\u0435\u0439 \u0442\u0435\u043C\u044B.\n- **\u0413\u043E\u0440\u044F\u0447\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438** (\u0441\u043C. \u0442\u0430\u0431\u043B\u0438\u0446\u0443 \u0432\u044B\u0448\u0435).\n- **\u041F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u043E\u0442\u0432\u0435\u0442\u0430** \u2014 \u043A\u043D\u043E\u043F\u043A\u0430 \u26F6 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0448\u0438\u0440\u0438\u043D\u0443 \u043E\u0442\u0432\u0435\u0442\u0430 \u0438\u043B\u0438 \u0440\u0430\u0437\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D (Fullscreen API).\n\n### \u041D\u0435\u043E\u043D\u043E\u0432\u043E\u0435 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C\n- \u0418\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0438 \u0440\u0430\u0434\u0438\u0443\u0441 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u043E\u0432 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438.\n\n---\n\n## \u041A\u043E\u043C\u0430\u043D\u0434\u044B (Ctrl+P)\n\n| \u041A\u043E\u043C\u0430\u043D\u0434\u0430 | \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 |\n|---|---|\n| \u041E\u0442\u043A\u0440\u044B\u0442\u044C Q&A Learner | \u041F\u0430\u043D\u0435\u043B\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 |\n| \u041D\u0430\u0447\u0430\u0442\u044C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435 | \u0421\u0435\u0441\u0441\u0438\u044F \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F |\n| \u041E\u0431\u0449\u0430\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043F\u043E \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044E | \u041E\u043A\u043D\u043E \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 |\n| \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 Q&A | \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u043B\u0430\u0433\u0438\u043D\u0430 |\n\n---\n\n## \u041F\u043E\u043B\u0435\u0437\u043D\u043E \u0437\u043D\u0430\u0442\u044C\n\n- **\u0420\u0435\u0436\u0438\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430** (\xAB\u{1F440} \u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\xBB) \u043D\u0435 \u043C\u0435\u043D\u044F\u0435\u0442 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443 \u2014 \u043C\u043E\u0436\u043D\u043E \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0442\u044C \u0431\u0435\u0437 \u043E\u0446\u0435\u043D\u043E\u043A.\n- \u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u0438\u0437 \u043F\u0430\u043F\u043A\u0438 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u0435\u0442 \u0435\u0451 \u043F\u0430\u043F\u043A\u0443 \u0432 \u043A\u043E\u0440\u0437\u0438\u043D\u0443 Obsidian. \u041F\u0430\u043F\u043A\u0438 \u0432\u043D\u0435 \u043F\u0430\u043F\u043A\u0438 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439 \u043D\u0435 \u0443\u0434\u0430\u043B\u044F\u044E\u0442\u0441\u044F \u2014 \u0443\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u043F\u0438\u0441\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438.\n- \u0414\u0430\u043D\u043D\u044B\u0435 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0432 `data.json` \u043F\u043B\u0430\u0433\u0438\u043D\u0430; \u0437\u0430\u043C\u0435\u0442\u043A\u0438-\u043E\u0442\u0432\u0435\u0442\u044B \u2014 \u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u0444\u0430\u0439\u043B\u044B \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430.\n";

// USER_README_EN.md
var USER_README_EN_default = '# Q&A Learner \u2014 User Guide\n\n**Q&A Learner** is an Obsidian plugin that turns your notes into question\u2013answer cards and helps you learn them with spaced repetition (the SM-2 algorithm).\n\n---\n\n## What the plugin can do\n\n- **Collections** \u2014 group cards by topic (each collection is a folder in the vault).\n- **Learning mode** \u2014 a "question \u2192 answer \u2192 rating" session powered by SM-2: the plugin decides when to show a card again.\n- **Preview mode** \u2014 browse cards without changing their statistics.\n- **Statistics** \u2014 daily progress, streaks, activity charts and card status distribution.\n- **Smart import** \u2014 create a collection from a single note or from an entire folder.\n- **Hotkeys** \u2014 study without the mouse.\n- **Appearance** \u2014 neon colors, an acrylic rating bar and color schemes.\n\n---\n\n## Creating a collection\n\nThere are three ways:\n\n1. **In the plugin window** \u2014 press the **\xAB+\xBB** button next to the collection search bar and enter a name.\n2. **In the plugin settings** \u2014 use the "Create a new collection" section.\n3. **From the file menu** \u2014 right-click a folder inside the collections folder and choose "Create a collection from folder".\n\n> A collection is stored as the folder `Collections/<Name>` in your vault.\n\n---\n\n## Adding cards\n\n1. Open Q&A Learner (the \u{1F9E0} ribbon icon or the "Open Q&A Learner" command).\n2. Choose the active collection in the search bar.\n3. Type a question into the left panel and press **"Add question"**.\n4. Attach an answer: drag a note into the answer buffer on the right and link it to a question \u2014 manually or with the **"Attach in order"** button.\n\nA card is a question (text) plus an answer (note in the vault). Answers can contain images, video, audio and any Markdown.\n\n---\n\n## Studying\n\n1. Press the **"Learning"** button in the collection window (or use the "Start learning" command).\n2. Configure the session: collection, filter (all / new / due) and order (sequential / random).\n3. Read the question \u2192 reveal the answer \u2192 rate yourself:\n   - \u{1F534} **Hard** \u2014 show again soon;\n   - \u{1F7E1} **Good** \u2014 medium interval;\n   - \u{1F7E2} **Easy** \u2014 long interval.\n4. When the session ends you will see a summary.\n\nA card is considered **learned** after 5 successful repetitions. Statistics are updated after every rating.\n\n---\n\n## Importing from notes and folders\n\nPress the **"Import"** button in the collection window:\n\n- **From a note** \u2014 questions are taken from list items (`-`, `*`, `1.`) and `###` headings; answers are everything between consecutive questions. A separate answer note is created for each question.\n- **From a folder** \u2014 every note becomes a card: the file name becomes the question and the note body becomes the answer. Files are sorted naturally (1, 2, ..., 10, 11).\n\nA collection is created and activated automatically after the import.\n\n---\n\n## Hotkeys\n\n| Action | Default | Where to change |\n|---|---|---|\n| Show / hide the answer | `\u2191` | Settings \u2192 "Show answer hotkey" |\n| Rate "Hard" | `\u2190` | Settings \u2192 "Card rating keys" |\n| Rate "Good" | `\u2193` | the same setting |\n| Rate "Easy" | `\u2192` | the same setting |\n\nRating keys can be switched to `A/S/D`, set to custom keys, or disabled.\n\n---\n\n## Settings\n\nOpen them from **Settings \u2192 Q&A Learner** (or the "Open Q&A settings" command).\n\n### General\n- **Default collections folder** \u2014 where new collections are stored (`Collections` by default).\n- **Daily goal** \u2014 how many cards to learn per day (10 by default).\n- **Create/delete collections** and **export plugin data to JSON**.\n\n### Learning mode (appearance)\n- **Acrylic rating bar background** and its opacity.\n- **Rating button color scheme**: neon or monochrome.\n- **Neon colors**: timer, eye button, daily-goal card, statistics scope toggle, preview mode, main buttons, ribbon icon. Theme accent color is used by default.\n- Answer text in learning and preview matches a regular Obsidian note and follows the global text size setting.\n- **Hotkeys** (see the table above).\n- **Fullscreen answer** \u2014 the \u26F6 button toggles the answer width or opens it in fullscreen mode (Fullscreen API).\n\n### Chart glow\n- Intensity and blur radius of the neon glow on statistics charts.\n\n---\n\n## Commands (Ctrl+P)\n\n| Command | Description |\n|---|---|\n| Open Q&A Learner | Opens the collections view |\n| Start learning | Starts a learning session |\n| Learning statistics | Opens the statistics window |\n| Open Q&A settings | Opens the plugin settings |\n\n---\n\n## Good to know\n\n- **Preview mode** (the \u{1F440} button) never changes statistics \u2014 use it to review cards freely.\n- Deleting a collection from the collections folder moves its folder to the Obsidian trash. Folders outside the collections folder are never deleted \u2014 only the collection record is removed.\n- Plugin data is stored in the plugin\'s `data.json`; answers are regular vault files.\n- Everything is stored locally. The plugin does not send data to external services.\n';

// modals/UserReadmeModal.ts
var UserReadmeModal = class extends import_obsidian11.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.renderComponent = null;
  }
  async onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    this.modalEl.addClass("qa-user-readme-modal");
    contentEl.createEl("h2", { text: t("readme.title") });
    const bodyEl = contentEl.createDiv({ cls: "qa-user-readme-body" });
    bodyEl.setText(t("readme.loading"));
    try {
      const content = getLanguage() === "en" ? USER_README_EN_default : USER_README_default;
      bodyEl.empty();
      const component = new import_obsidian11.Component();
      component.load();
      this.renderComponent = component;
      await import_obsidian11.MarkdownRenderer.render(
        this.app,
        content,
        bodyEl,
        "USER_README.md",
        component
      );
    } catch (error) {
      console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0441\u043F\u0440\u0430\u0432\u043A\u0438:", error);
      bodyEl.setText(t("readme.error"));
      new import_obsidian11.Notice(t("readme.error"));
    }
  }
  onClose() {
    var _a;
    (_a = this.renderComponent) == null ? void 0 : _a.unload();
    this.renderComponent = null;
    this.contentEl.empty();
  }
};

// settings/settings.ts
var QAndALearnerSettingsTab = class extends import_obsidian12.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    var _a, _b, _c, _d;
    const { containerEl } = this;
    containerEl.empty();
    const headerEl = containerEl.createDiv({ cls: "qa-settings-header" });
    headerEl.createEl("h2", { text: t("settings.title") });
    const helpIcon = headerEl.createDiv({
      cls: "qa-settings-help-icon",
      attr: { "aria-label": t("settings.help"), role: "button", tabindex: "0" }
    });
    (0, import_obsidian12.setIcon)(helpIcon, "help-circle");
    helpIcon.title = t("settings.help");
    helpIcon.onclick = () => {
      new UserReadmeModal(this.app, this.plugin).open();
    };
    new import_obsidian12.Setting(containerEl).setName(t("settings.language.name")).setDesc(t("settings.language.desc")).addDropdown((dropdown) => {
      var _a2;
      dropdown.addOption("ru", t("settings.language.ru")).addOption("en", t("settings.language.en")).setValue((_a2 = this.plugin.settings.language) != null ? _a2 : "ru").onChange(async (value) => {
        const lang = value;
        this.plugin.settings.language = lang;
        setLanguage(lang);
        await this.plugin.saveSettings();
        emitAppEvent(this.app, LANGUAGE_CHANGED);
        this.display();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.folder.name")).setDesc(t("settings.folder.desc")).addText((text) => {
      text.setValue(this.plugin.settings.defaultCollectionFolder).onChange(async (value) => {
        this.plugin.settings.defaultCollectionFolder = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.dailyGoal.name")).setDesc(t("settings.dailyGoal.desc")).addText((text) => {
      const currentGoal = this.plugin.settings.dailyGoal || 10;
      text.setValue(String(currentGoal));
      const commit = async () => {
        const raw = text.inputEl.value.trim();
        const num = Number(raw);
        if (!Number.isInteger(num) || num < 1 || num > 999) {
          new import_obsidian12.Notice(t("stats.notice.goalRange"));
          text.setValue(String(this.plugin.settings.dailyGoal || 10));
          return;
        }
        await this.plugin.dataManager.setDailyGoal(num);
        this.notifyDailyGoalChanged();
      };
      text.inputEl.addEventListener("blur", () => {
        void commit();
      });
      text.inputEl.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          text.inputEl.blur();
        }
      });
    });
    containerEl.createEl("h3", { text: t("settings.learningMode") });
    const ui = (_a = this.plugin.settings.learningUi) != null ? _a : {
      acrylicBackground: false,
      panelOpacity: 0,
      colorScheme: "neon"
    };
    new import_obsidian12.Setting(containerEl).setName(t("settings.acrylic.name")).setDesc(t("settings.acrylic.desc")).addToggle((toggle) => {
      toggle.setValue(ui.acrylicBackground).onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.acrylicBackground = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.opacity.name")).setDesc(t("settings.opacity.desc")).addSlider((slider) => {
      slider.setLimits(0, 100, 5).setValue(ui.panelOpacity).setDynamicTooltip().onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.panelOpacity = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.colorScheme.name")).setDesc(t("settings.colorScheme.desc")).addDropdown((dropdown) => {
      dropdown.addOption("neon", t("settings.colorScheme.neon")).addOption("monochrome", t("settings.colorScheme.mono")).setValue(ui.colorScheme).onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.colorScheme = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.timerNeon.name")).setDesc(t("settings.timerNeon.desc")).addColorPicker((color) => {
      color.setValue(this.getColorPickerValue(ui.timerNeonColor)).onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.timerNeonColor = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.eyeNeon.name")).setDesc(t("settings.eyeNeon.desc")).addColorPicker((color) => {
      color.setValue(this.getColorPickerValue(ui.eyeNeonColor)).onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.eyeNeonColor = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.goalNeon.name")).setDesc(t("settings.goalNeon.desc")).addColorPicker((color) => {
      color.setValue(this.getColorPickerValue(ui.goalNeonColor)).onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.goalNeonColor = value;
        await this.plugin.saveSettings();
        this.notifyChartsRedraw();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.scopeNeon.name")).setDesc(t("settings.scopeNeon.desc")).addColorPicker((color) => {
      color.setValue(this.getColorPickerValue(ui.scopeToggleNeonColor)).onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.scopeToggleNeonColor = value;
        await this.plugin.saveSettings();
        this.notifyChartsRedraw();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.previewNeon.name")).setDesc(t("settings.previewNeon.desc")).addColorPicker((color) => {
      color.setValue(this.getColorPickerValue(ui.previewNeonColor)).onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.previewNeonColor = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.mainNeon.name")).setDesc(t("settings.mainNeon.desc")).addColorPicker((color) => {
      color.setValue(this.getColorPickerValue(ui.mainButtonsNeonColor)).onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.mainButtonsNeonColor = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.ribbonNeon.name")).setDesc(t("settings.ribbonNeon.desc")).addColorPicker((color) => {
      color.setValue(this.getColorPickerValue(ui.ribbonNeonColor)).onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.ribbonNeonColor = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.previewBehavior.name")).setDesc(t("settings.previewBehavior.desc")).addDropdown((dropdown) => {
      var _a2;
      dropdown.addOption("toggle", t("settings.previewBehavior.toggle")).addOption("persistent", t("settings.previewBehavior.persistent")).setValue((_a2 = ui.previewAnswerBehavior) != null ? _a2 : "toggle").onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.previewAnswerBehavior = value;
        await this.plugin.saveSettings();
      });
    });
    const hotkeySetting = new import_obsidian12.Setting(containerEl).setName(t("settings.hotkey.name")).setDesc(t("settings.hotkey.desc"));
    const hotkey = (_b = ui.toggleAnswerHotkey) != null ? _b : { key: "ArrowUp", alt: false, ctrl: false, shift: false, meta: false };
    const formatHotkey = (hk) => {
      const parts = [];
      if (hk.ctrl) parts.push("Ctrl");
      if (hk.alt) parts.push("Alt");
      if (hk.shift) parts.push("Shift");
      if (hk.meta) parts.push("Meta");
      parts.push(this.formatKeyLabel(hk.key));
      return parts.join(" + ");
    };
    hotkeySetting.addText((text) => {
      text.setValue(formatHotkey(hotkey));
      text.inputEl.readOnly = true;
      text.inputEl.placeholder = t("settings.hotkey.placeholder");
      const capture = async (e) => {
        if (["AltLeft", "AltRight", "ControlLeft", "ControlRight", "ShiftLeft", "ShiftRight", "MetaLeft", "MetaRight"].includes(e.code)) {
          return;
        }
        if (e.code === "Escape" || e.code === "Tab") return;
        e.preventDefault();
        e.stopPropagation();
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.toggleAnswerHotkey = {
          key: e.code,
          alt: e.altKey,
          ctrl: e.ctrlKey,
          shift: e.shiftKey,
          meta: e.metaKey
        };
        await this.plugin.saveSettings();
        text.setValue(formatHotkey(this.plugin.settings.learningUi.toggleAnswerHotkey));
      };
      text.inputEl.addEventListener("keydown", capture);
    }).addExtraButton((button) => {
      button.setIcon("rotate-ccw").setTooltip(t("settings.hotkey.reset"));
      button.onClick(async () => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.toggleAnswerHotkey = { key: "ArrowUp", alt: false, ctrl: false, shift: false, meta: false };
        await this.plugin.saveSettings();
        this.display();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.ratingKeys.name")).setDesc(t("settings.ratingKeys.desc")).addDropdown((dropdown) => {
      var _a2;
      dropdown.addOption("arrows", t("settings.ratingKeys.arrows")).addOption("asd", t("settings.ratingKeys.asd")).addOption("custom", t("settings.ratingKeys.custom")).addOption("disabled", t("settings.ratingKeys.disabled")).setValue((_a2 = ui.ratingKeyPreset) != null ? _a2 : "arrows").onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.ratingKeyPreset = value;
        await this.plugin.saveSettings();
        this.display();
      });
    });
    if (((_c = ui.ratingKeyPreset) != null ? _c : "arrows") === "custom") {
      const customKeys = (_d = ui.customRatingKeys) != null ? _d : { hard: "", good: "", easy: "" };
      const keyLabels = [
        { field: "hard", name: t("learning.rating.hard") },
        { field: "good", name: t("learning.rating.good") },
        { field: "easy", name: t("learning.rating.easy") }
      ];
      for (const { field, name } of keyLabels) {
        new import_obsidian12.Setting(containerEl).setName(t("settings.customKey.name", { name })).setDesc(t("settings.customKey.desc")).addText((text) => {
          const current = customKeys[field];
          text.setValue(current ? this.formatKeyLabel(current) : "");
          text.inputEl.readOnly = true;
          text.inputEl.placeholder = t("settings.customKey.placeholder");
          text.inputEl.addEventListener("keydown", async (e) => {
            if (["AltLeft", "AltRight", "ControlLeft", "ControlRight", "ShiftLeft", "ShiftRight", "MetaLeft", "MetaRight"].includes(e.code)) {
              return;
            }
            if (e.code === "Escape" || e.code === "Tab") return;
            e.preventDefault();
            e.stopPropagation();
            if (!this.plugin.settings.learningUi) {
              this.plugin.settings.learningUi = { ...ui };
            }
            if (!this.plugin.settings.learningUi.customRatingKeys) {
              this.plugin.settings.learningUi.customRatingKeys = { hard: "", good: "", easy: "" };
            }
            this.plugin.settings.learningUi.customRatingKeys[field] = e.code;
            await this.plugin.saveSettings();
            text.setValue(this.formatKeyLabel(e.code));
          });
        });
      }
    }
    new import_obsidian12.Setting(containerEl).setName(t("settings.fullscreenApi.name")).setDesc(t("settings.fullscreenApi.desc")).addToggle((toggle) => {
      var _a2;
      toggle.setValue((_a2 = ui.answerFullscreenApi) != null ? _a2 : false).onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.answerFullscreenApi = value;
        await this.plugin.saveSettings();
      });
    });
    containerEl.createEl("h3", { text: t("settings.chartGlow") });
    new import_obsidian12.Setting(containerEl).setName(t("settings.glowIntensity.name")).setDesc(t("settings.glowIntensity.desc")).addSlider((slider) => {
      var _a2;
      slider.setLimits(0, 100, 5).setValue((_a2 = ui.chartGlowIntensity) != null ? _a2 : 50).setDynamicTooltip().onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.chartGlowIntensity = value;
        await this.plugin.saveSettings();
        this.notifyChartsRedraw();
      });
    });
    new import_obsidian12.Setting(containerEl).setName(t("settings.glowRadius.name")).setDesc(t("settings.glowRadius.desc")).addSlider((slider) => {
      var _a2;
      slider.setLimits(0, 20, 1).setValue((_a2 = ui.chartGlowRadius) != null ? _a2 : 10).setDynamicTooltip().onChange(async (value) => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.chartGlowRadius = value;
        await this.plugin.saveSettings();
        this.notifyChartsRedraw();
      });
    });
    let collectionNameInput;
    new import_obsidian12.Setting(containerEl).setName(t("settings.createCollection.name")).setDesc(t("settings.createCollection.desc")).addText((text) => {
      collectionNameInput = text;
      text.setPlaceholder(t("settings.createCollection.placeholder"));
    }).addButton((button) => {
      button.setButtonText(t("settings.create")).setCta().onClick(async () => {
        const name = collectionNameInput.inputEl.value.trim();
        if (name) {
          try {
            await this.plugin.dataManager.createCollection(name);
            collectionNameInput.setValue("");
            this.display();
            this.refreshOpenCollectionViews();
          } catch (error) {
            new import_obsidian12.Notice(error.message);
          }
        }
      });
    });
    containerEl.createEl("h3", { text: t("settings.existingCollections") });
    this.renderCollectionsList(containerEl);
    new import_obsidian12.Setting(containerEl).setName(t("settings.export.name")).setDesc(t("settings.export.desc")).addButton((button) => {
      button.setButtonText(t("settings.export.button")).onClick(() => {
        const dataStr = JSON.stringify(this.plugin.settings, null, 2);
        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "qa-learner-data.json";
        a.click();
        URL.revokeObjectURL(url);
      });
    });
  }
  /**
   * Возвращает фактический цвет акцента темы (var(--interactive-accent))
   * в hex-формате для color picker'а. ColorComponent не умеет отображать
   * CSS-переменные, поэтому значение вычисляется через getComputedStyle.
   * Поддерживает форматы: '#8A5CF5', 'rgb(138, 92, 245)', '138, 92, 245'.
   * @returns hex-цвет либо fallback '#8A5CF5', если вычислить не удалось
   */
  getAccentColorHex() {
    const FALLBACK = "#8A5CF5";
    const raw = getComputedStyle(document.body).getPropertyValue("--interactive-accent").trim();
    if (!raw) return FALLBACK;
    if (/^#[0-9a-fA-F]{3,8}$/.test(raw)) return raw;
    const toHex = (r, g, b) => `#${[r, g, b].map((v) => Number(v).toString(16).padStart(2, "0")).join("")}`;
    const rgbFn = raw.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*[\d.]+\s*)?\)$/i);
    if (rgbFn) return toHex(rgbFn[1], rgbFn[2], rgbFn[3]);
    const rgbList = raw.match(/^\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*$/);
    if (rgbList) return toHex(rgbList[1], rgbList[2], rgbList[3]);
    return FALLBACK;
  }
  /**
   * Возвращает значение настройки цвета для color picker'а:
   * выбор пользователя, а если не задан — актуальный акцент темы
   * (вместо жёсткого дефолта #4d96ff).
   */
  getColorPickerValue(value) {
    return value != null ? value : this.getAccentColorHex();
  }
  /**
   * Уведомляет открытые диаграммы статистики об изменении настроек свечения.
   * GlobalStatisticsModal слушает это событие и перерисовывает графики
   * с новыми параметрами (без переоткрытия модалки).
   */
  notifyChartsRedraw() {
    emitAppEvent(this.app, CHARTS_REDRAW);
  }
  /**
   * Человекочитаемая метка кода клавиши (KeyboardEvent.code):
   * 'ArrowLeft' → '←', 'KeyA' → 'A', 'Space' → 'Пробел'.
   */
  formatKeyLabel(code) {
    const arrowLabels = {
      ArrowLeft: "\u2190",
      ArrowRight: "\u2192",
      ArrowUp: "\u2191",
      ArrowDown: "\u2193"
    };
    if (arrowLabels[code]) return arrowLabels[code];
    if (code === "Space") return t("settings.hotkey.space");
    if (code.startsWith("Key")) return code.slice(3);
    if (code.startsWith("Digit")) return code.slice(5);
    return code;
  }
  /**
   * Уведомляет открытую модалку статистики об изменении дневной цели,
   * чтобы карточка «Цель на сегодня» обновилась без переоткрытия
   */
  notifyDailyGoalChanged() {
    emitAppEvent(this.app, DAILY_GOAL_CHANGED);
  }
  renderCollectionsList(container) {
    const collections = this.plugin.dataManager.getAllCollections();
    if (collections.length === 0) {
      container.createEl("p", {
        text: t("settings.noCollections"),
        cls: "qa-empty-message"
      });
      return;
    }
    const listEl = container.createDiv({ cls: "qa-collections-list" });
    for (const collection of collections) {
      const itemEl = listEl.createDiv({ cls: "setting-item" });
      itemEl.createDiv({
        cls: "setting-item-info",
        text: collection.name
      });
      const controlEl = itemEl.createDiv({ cls: "setting-item-control" });
      const browseBtn = controlEl.createEl("button", {
        cls: "mod-icon",
        attr: { "aria-label": t("settings.openCollection") }
      });
      (0, import_obsidian12.setIcon)(browseBtn, "eye");
      browseBtn.title = t("settings.openCollection");
      browseBtn.onclick = () => {
        this.openCollectionViewForCollection(collection.id);
      };
      const deleteBtn = controlEl.createEl("button", {
        cls: "mod-icon",
        attr: { "aria-label": t("settings.deleteCollection") }
      });
      (0, import_obsidian12.setIcon)(deleteBtn, "trash");
      deleteBtn.title = t("settings.deleteCollection");
      deleteBtn.onclick = () => {
        this.onCollectionDelete(collection.id, collection.name, collection.folderPath);
      };
    }
  }
  /**
   * Открывает CollectionView и активирует указанную коллекцию.
   * Использует существующий leaf, если view уже открыт, — тогда
   * состояние обновляется через setState без пересоздания вкладки.
   * @param collectionId - идентификатор коллекции для отображения
   */
  async openCollectionViewForCollection(collectionId) {
    const existingLeaves = this.app.workspace.getLeavesOfType(COLLECTION_VIEW);
    let leaf;
    if (existingLeaves.length > 0) {
      leaf = existingLeaves[0];
    } else {
      leaf = this.app.workspace.getLeaf();
    }
    await leaf.setViewState({
      type: COLLECTION_VIEW,
      state: { collectionId }
    });
    await this.app.workspace.revealLeaf(leaf);
  }
  /**
   * Обновляет уже открытые панели коллекций после создания/удаления
   * коллекции в настройках.
   */
  refreshOpenCollectionViews() {
    for (const leaf of this.app.workspace.getLeavesOfType(COLLECTION_VIEW)) {
      const view = leaf.view;
      if (view.forceRefresh) {
        void view.forceRefresh();
      }
    }
  }
  onCollectionDelete(collectionId, collectionName, folderPath) {
    const modal = new import_obsidian12.Modal(this.app);
    modal.contentEl.createEl("h2", { text: t("settings.deleteModal.title") });
    modal.contentEl.createEl("p", {
      text: t("settings.deleteModal.confirm", { name: collectionName })
    });
    const collection = this.plugin.dataManager.getCollection(collectionId);
    const canTrash = collection ? this.plugin.dataManager.canTrashCollectionFolder(collection) : false;
    modal.contentEl.createEl("p", {
      text: canTrash ? t("settings.deleteModal.folderWarning", { path: folderPath }) : t("settings.deleteModal.folderKept", { path: folderPath }),
      cls: "qa-warning-text"
    });
    const buttonContainer = modal.contentEl.createDiv({ cls: "modal-button-container" });
    const cancelBtn = buttonContainer.createEl("button", {
      text: t("settings.cancel"),
      cls: "mod-cta"
    });
    cancelBtn.onclick = () => modal.close();
    const deleteBtn = buttonContainer.createEl("button", {
      text: t("settings.delete"),
      cls: "mod-warning"
    });
    deleteBtn.onclick = async () => {
      try {
        await this.plugin.dataManager.deleteCollectionWithFolder(collectionId);
        modal.close();
        this.display();
        this.refreshOpenCollectionViews();
        new import_obsidian12.Notice(t("settings.notice.deleted", { name: collectionName }));
      } catch (error) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438:", error);
        new import_obsidian12.Notice(t("settings.notice.deleteError", { error: error instanceof Error ? error.message : String(error) }));
      }
    };
    modal.open();
  }
};

// main.ts
var QAndALearnerPlugin = class extends import_obsidian13.Plugin {
  async onload() {
    var _a, _b, _c;
    const storage = new StorageService(this.app);
    this.dataManager = new DataManager(this, storage);
    await this.dataManager.load();
    this.settings = this.dataManager.getSettings();
    if (!this.settings.learningUi) {
      this.settings.learningUi = {
        acrylicBackground: false,
        panelOpacity: 0,
        colorScheme: "neon"
      };
      await this.saveSettings();
    }
    setLanguage((_a = this.settings.language) != null ? _a : "ru");
    this.dataManager.syncSettings(this.settings);
    await this.ensureCollectionsFolder();
    this.registerView(COLLECTION_VIEW, (leaf) => {
      return new CollectionView(leaf, this);
    });
    this.registerView(LEARNING_VIEW, (leaf) => {
      return new LearningView(leaf, this);
    });
    this.registerView(PREVIEW_VIEW, (leaf) => {
      return new PreviewView(leaf, this);
    });
    const ribbonEl = this.addRibbonIcon("brain", "Q&A Learner", async () => {
      await this.activateViewInCenter();
    });
    const ribbonNeonColor = (_c = (_b = this.settings.learningUi) == null ? void 0 : _b.ribbonNeonColor) != null ? _c : "var(--interactive-accent)";
    ribbonEl.addClass("qa-ribbon-neon");
    ribbonEl.style.setProperty("--qa-ribbon-neon-color", ribbonNeonColor);
    this.addCommand({
      id: "open-qa-settings",
      name: t("main.cmd.openSettings"),
      callback: () => {
        var _a2, _b2;
        const setting = this.app.setting;
        (_a2 = setting == null ? void 0 : setting.open) == null ? void 0 : _a2.call(setting);
        (_b2 = setting == null ? void 0 : setting.openTabById) == null ? void 0 : _b2.call(setting, this.manifest.id);
      }
    });
    this.addCommand({
      id: "open-qa-learner-window",
      name: t("main.cmd.openLearner"),
      callback: () => {
        this.openCollectionView();
      }
    });
    this.addCommand({
      id: "start-learning",
      name: t("main.cmd.startLearning"),
      callback: async () => {
        const collections = this.dataManager.getAllCollections();
        if (collections.length === 0) {
          new import_obsidian13.Notice(t("main.notice.createCollectionFirst"));
          return;
        }
        const modal = new LearningConfigModal(this.app, collections);
        modal.on_submit = async (config) => {
          const leaf = this.app.workspace.getLeaf(false);
          if (leaf) {
            await leaf.setViewState({
              type: LEARNING_VIEW,
              active: true
            });
            const view = leaf.view;
            await view.startSession(config);
            new import_obsidian13.Notice(t("main.notice.sessionStarted"));
          }
        };
        modal.open();
      }
    });
    this.addCommand({
      id: "show-global-stats",
      name: t("main.cmd.globalStats"),
      callback: () => {
        const modal = new GlobalStatisticsModal(this.app, this);
        modal.open();
      }
    });
    this.addSettingTab(new QAndALearnerSettingsTab(this.app, this));
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
      const root = this.dataManager.getCollectionFolderRoot();
      const alreadyACollection = file instanceof import_obsidian13.TFolder && this.dataManager.getAllCollections().some(
        (collection) => collection.folderPath === file.path
      );
      if (file instanceof import_obsidian13.TFolder && file.path !== root && file.path.startsWith(root + "/") && !alreadyACollection) {
        menu.addItem((item) => {
          item.setTitle(t("main.menu.createFromFolder")).setIcon("folder-plus").onClick(async () => {
            try {
              const collection = await this.dataManager.createCollection(
                file.name,
                file.path
              );
              await this.dataManager.setActiveCollection(collection.id);
              new import_obsidian13.Notice(t("main.notice.collectionCreated"));
            } catch (error) {
              new import_obsidian13.Notice(error.message);
            }
          });
        });
      }
    }));
    this.register(onAppEvent(this.app, LANGUAGE_CHANGED, () => this.updateCommandNames()));
  }
  async ensureCollectionsFolder() {
    const folderPath = this.settings.defaultCollectionFolder || "Collections";
    try {
      await new StorageService(this.app).ensureFolderExists(folderPath);
    } catch (err) {
      console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0430\u043F\u043A\u0443 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0439:", err);
    }
  }
  /**
   * Обновляет названия команд после смены языка.
   */
  updateCommandNames() {
    var _a;
    const commands = (_a = this.app.commands) == null ? void 0 : _a.commands;
    if (!commands) return;
    const names = {
      "open-qa-settings": t("main.cmd.openSettings"),
      "open-qa-learner-window": t("main.cmd.openLearner"),
      "start-learning": t("main.cmd.startLearning"),
      "show-global-stats": t("main.cmd.globalStats")
    };
    const prefix = `${this.manifest.id}:`;
    for (const [id, command] of Object.entries(commands)) {
      if (!id.startsWith(prefix)) continue;
      const key = id.slice(prefix.length);
      if (names[key]) command.name = names[key];
    }
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  async openCollectionView() {
    const existingLeaves = this.app.workspace.getLeavesOfType(COLLECTION_VIEW);
    let leaf;
    if (existingLeaves.length > 0) {
      leaf = existingLeaves[0];
    } else {
      leaf = this.app.workspace.getRightLeaf(false);
      if (!leaf) {
        console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C");
        new import_obsidian13.Notice(t("main.error.openPanel"));
        return;
      }
    }
    await leaf.setViewState({ type: COLLECTION_VIEW });
    await this.app.workspace.revealLeaf(leaf);
    new import_obsidian13.Notice(t("main.notice.opened"));
  }
  /**
   * Активирует представление CollectionView в центральном рабочем пространстве
   * (вкладка рядом с обычными заметками)
   */
  async activateViewInCenter() {
    const leaf = this.app.workspace.getLeaf(false);
    if (!leaf) {
      console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043B\u0438\u0441\u0442 \u0432 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u043C \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0435");
      new import_obsidian13.Notice(t("main.error.openTab"));
      return;
    }
    await leaf.setViewState({ type: COLLECTION_VIEW, active: true });
    await this.app.workspace.revealLeaf(leaf);
    new import_obsidian13.Notice(t("main.notice.openedCenter"));
  }
};
