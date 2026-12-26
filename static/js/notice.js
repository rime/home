const notices = [
    {
        start: '2018/05/19 GMT+0800',
        length: 7,
        mode: 'rip-mode',
        notice: '鄭張尚芳先生千古'
    },
    {
        start: '2019/04/01 GMT+0800',
        length: 1,
        mode: 'fool-mode',
        notice: 'Rime 輸入法現已集成到 Googie 原生 Ambroid 及 ioOS 平臺，可由 rime.io 下載安裝配方'
    },
    {
        start: '2020/04/04 GMT+0800',
        length: 1,
        mode: 'rip-mode',
        notice: '清明追思 家國永念'
    },
    {
        start: '2022/11/30 GMT+0800',
        length: 7,
        mode: 'rip-mode',
        notice: '人的生命是有限的　知識是那麼浩瀚　即使你怎麼盡全力地努力　也只能得到一點點'
    },
    {
        start: '2025/02/11 GMT+0800',
        length: 1,
        notice: '《汉语拼音方案》是中国人名、地名和中文文献罗马字母拼写法的统一规范，并用于汉字不便或不能使用的领域。'
    },
    {
        start: '2025/04/01 GMT+0800',
        length: 1,
        mode: 'fool-mode',
        notice: 'R²ime 高階開發者測試版震驚出爐！在線試用，可由 rime.io 安裝配方',
        linkIcon: 'fa fa-flask',
        linkUrl: 'https://rime.io'
    },
    {
        start: '2025/04/02 GMT+0800',
        length: 3,
        notice: '鼠鬚管　爲物雖微情不淺　新詩醉墨時一揮　別後寄我無辭遠',
        linkIcon: 'fa fa-music',
        linkUrl: '/blog/2025/03/01/theme-music/#其三-鼠鬚管'
    },
    {
        // 拼音生日獻禮——漢語拼音方案批准日（1958年2月11日）
        start: '2026/02/11 GMT+0800',
        length: 3, // 慶祝三天
        sequence: [
            { pinyin: "jinian", hanzi: "紀念" },
            { pinyin: " ", hanzi: " " }, // 空格
            { pinyin: "hanyu", hanzi: "漢語" },
            { pinyin: "pinyin", hanzi: "拼音" },
            { pinyin: " ", hanzi: " " },
            { pinyin: "banbu", hanzi: "頒布" },
            { pinyin: " ", hanzi: " " },
            { pinyin: "68", hanzi: "68" },
            { pinyin: "zhounian", hanzi: "週年" }
        ],
        strudel: 'https://strudel.cc/#Ci8vIOa8ouiqnuaLvOmfs%2BWtl%2BavjeatjCAoMTk1OCkgLSDmi7zpn7PnlJ%2Fml6Xnjbvnpq4KCm5vdGUoYAogIFtjNEAxLjUgZDRAMC41XSBbZTQgYzRdCiAgW2U0IGc0QDAuNSBhNEAwLjVdIGc0CiAgW2E0QDEuNSBnNEAwLjVdIFtlNCBnNF0KICBbZDQgZTRdIGQ0CgogIFtnNCBlNF0gW2c0QDEuNSBnNEAwLjVdIAogIFtjNSBnNF0gYTQKICBbZzRAMC43NSBnNEAwLjI1IGE0XSBbZTQgYzRdCiAgW2Q0IGU0XSBjNAogIAogIH4gfiB%2BYCkKICAucygicGlhbm8iKSAgICAgICAvLyDpn7PoibIKICAuY2xpcCgxKSAgICAgICAgICAvLyDorpPogbLpn7Pnn63kv4PmnInlipvvvIzkuI3mi5bms6XluLbmsLQKICAubHBmKDIwMDApICAgICAgICAvLyDmv77ms6LlmajvvIzorpPogbLpn7PmuqvmmpbkuIDpu54KICAucm9vbSgwLjUpICAgICAgICAvLyDliqDkuIDpu57pu57lm57pn7MKICAuc2xvdygxMikgICAgICAgICAgLy8g6Kit5a6a6YCf5bqm'
    },
    {
        // 林語堂先生五十週年忌辰（明快打字機模擬）
        start: '2026/03/26 GMT+0800',
        length: 7,
        mode: 'rip-mode mingkwai-mode',
        sequence: [
            // 格式：{ top: "首鈕", bottom: "末鈕", hanzi: "漢字" }
            // 不需要展示鍵面動畫，可以直接用單字輸出
            { top: "首鈕〇七", bottom: "末鈕二三", hanzi: "人" },
            { top: "首鈕〇七", bottom: "末鈕二三", hanzi: "人" },
            { top: "首鈕一六", bottom: "末鈕一〇", hanzi: "可" },
            { top: "首鈕一三", bottom: "末鈕二六", hanzi: "用" },
            { top: "", bottom: "", hanzi: "、" },
            { top: "首鈕一八", bottom: "末鈕〇二", hanzi: "不" },
            { top: "首鈕二五", bottom: "末鈕一〇", hanzi: "學" },
            { top: "首鈕一八", bottom: "末鈕二六", hanzi: "而" },
            { top: "首鈕二九", bottom: "末鈕一八", hanzi: "能" },
            { top: "", bottom: "", hanzi: "——" },
            { top: "首鈕一二", bottom: "末鈕〇四", hanzi: "林" },
            { top: "首鈕三三", bottom: "末鈕〇五", hanzi: "語" },
            { top: "首鈕二四", bottom: "末鈕〇七", hanzi: "堂" },
            { top: "首鈕二一", bottom: "末鈕一六", hanzi: "先" },
            { top: "首鈕二一", bottom: "末鈕〇七", hanzi: "生" },
            { top: "首鈕〇三", bottom: "末鈕一三", hanzi: "畢" },
            { top: "首鈕二一", bottom: "末鈕〇七", hanzi: "生" },
            { top: "首鈕三六", bottom: "末鈕二七", hanzi: "之" },
            { top: "首鈕一六", bottom: "末鈕〇七", hanzi: "理" },
            { top: "首鈕一二", bottom: "末鈕一四", hanzi: "想" },
            { top: "", bottom: "", hanzi: "，" },
            { top: "首鈕一六", bottom: "末鈕〇五", hanzi: "吾" },
            { top: "首鈕二二", bottom: "末鈕一三", hanzi: "輩" },
            { top: "首鈕二四", bottom: "末鈕〇三", hanzi: "當" },
            { top: "首鈕二九", bottom: "末鈕二五", hanzi: "續" },
            { top: "首鈕二〇", bottom: "末鈕〇六", hanzi: "求" },
            { top: "首鈕二〇", bottom: "末鈕一〇", hanzi: "輸" },
            { top: "首鈕〇七", bottom: "末鈕二三", hanzi: "入" },
            { top: "首鈕三六", bottom: "末鈕二七", hanzi: "之" },
            { top: "首鈕〇二", bottom: "末鈕二四", hanzi: "明" },
            { top: "首鈕一二", bottom: "末鈕二三", hanzi: "快" },
            { top: "", bottom: "", hanzi: "。" },
        ],
        // 覆寫打字機動畫邏輯，以適應「雙鍵連打」模式
        customRenderer: async function(container, sequence, sleep, preview) {
            await sleep(800);
            for (let item of sequence) {
                // 1. 打出首鈕 (顯示上方鍵面)
                if (item.top) {
                    preview.set(item.top);
                    await sleep(200 + Math.random() * 100);
                }
                // 2. 打出末鈕 (顯示下方鍵面，此時可能會短暫並存或被字體引擎處理)
                if (item.bottom) {
                    preview.set(item.top + item.bottom);
                    await sleep(200 + Math.random() * 100);
                }
                if (item.top || item.bottom) {
                    await sleep(150);
                    preview.clear(); // 清除鍵面緩衝區
                }
                // 3. 輸出最終漢字
                container.append(document.createTextNode(item.hanzi));
                await sleep(350);
            }
        }
    },
    {
        // 朱邦復先生辭世紀念（倉頡組字模擬）
        start: '2026/12/25 GMT+0800',
        length: 7,
        mode: 'rip-mode cangjie-mode',
        sequence: [
            // 格式：{ code: "倉頡碼", steps: "逐鍵首選字", hanzi: "漢字" }
            { code: "日",       steps: "日",       hanzi: "日" },
            { code: "月",       steps: "月",       hanzi: "月" },
            { code: "金",       steps: "金",       hanzi: "金" },
            { code: "木",       steps: "木",       hanzi: "木" },
            { code: "水",       steps: "水",       hanzi: "水" },
            { code: "火",       steps: "火",       hanzi: "火" },
            { code: "土",       steps: "土",       hanzi: "土" },
            { hanzi: "，" },
            { code: "廿",       steps: "廿",       hanzi: "廿" },
            { code: "田金",     steps: "田四",     hanzi: "四" },
            { code: "女火弓土", steps: "女給彎紐", hanzi: "紐" },
            { code: "木竹一中", steps: "木才析析", hanzi: "析" },
            { code: "廿田中月", steps: "廿曲萬萬", hanzi: "萬" },
            { code: "竹十",     steps: "竹千",     hanzi: "千" },
            { code: "十弓木",   steps: "十宆字",   hanzi: "字" },
            { hanzi: "；" },
            { code: "人戈日口",   steps: "人伐食倉",   hanzi: "倉" },
            { code: "土口一月金", steps: "土吉頡頡頡", hanzi: "頡" },
            { code: "一口尸手火", steps: "一石砸碼碼", hanzi: "碼" },
            { code: "金戈",       steps: "金公",       hanzi: "公" },
            { code: "卜口十大日", steps: "卜占計諸諸", hanzi: "諸" },
            { code: "一大",       steps: "一天",       hanzi: "天" },
            { code: "一卜",       steps: "一下",       hanzi: "下" },
            { hanzi: "，" },
            { code: "日弓一廿", steps: "日門閂開", hanzi: "開" },
            { code: "中",       steps: "中",       hanzi: "中" },
            { code: "卜大",     steps: "卜文",     hanzi: "文" },
            { code: "一月田山", steps: "一而雷電", hanzi: "電" },
            { code: "月女女田", steps: "月妥腦腦", hanzi: "腦" },
            { code: "戈弓人",   steps: "戈冖之",   hanzi: "之" },
            { code: "竹土竹山", steps: "竹壬先先", hanzi: "先" },
            { hanzi: "。" },
        ],
        // 覆寫打字機動畫邏輯，模擬倉頡逐碼累加時待選字逐步變化的組字過程
        customRenderer: async function(container, sequence, sleep, preview) {
            await sleep(800);
            for (let item of sequence) {
                if (!item.code) {
                    container.append(document.createTextNode(item.hanzi));
                    await sleep(380);
                    continue;
                }
                let radicals = Array.from(item.code);
                let candidates = Array.from(item.steps || '');
                let prefix = '';
                for (let i = 0; i < radicals.length; i++) {
                    prefix += radicals[i];
                    let cand = candidates[i] || item.hanzi;
                    preview.set([
                        document.createTextNode(cand),
                        $('<span class="cangjie-code"></span>').text(prefix)
                    ]);
                    await sleep(220 + Math.random() * 80);
                }
                await sleep(160);
                preview.clear();
                container.append(document.createTextNode(item.hanzi));
                await sleep(220);
            }
        }
    },
];

(function maybeDisplayNotice() {
    let today = new Date();
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    for (let entry of notices) {
        let startDate = new Date(entry.start);
        if (today < startDate) continue;
        let endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + entry.length);
        if (today > endDate) continue;

        if (entry.mode) $(document.body).addClass(entry.mode);

        let parentHeader = $('.front-matter');
        let noticeContainer = parentHeader.find('.notice');
        parentHeader.find('.slogan').hide();

        // 清空並移除可能的殘留類名
        noticeContainer.empty().removeClass('typewriter-mode');

        // === A. 打字機模式 ===
        if (entry.sequence) {
            noticeContainer.addClass('typewriter-mode');

            let stageSpan = $('<span class="rime-typewriter-stage" role="button" tabindex="-1" aria-label="重放打字動畫"></span>');
            let typeWriterSpan = $('<span id="rime-typewriter"></span>');
            let caretAnchor = $('<span class="rime-caret-anchor"></span>');
            let preeditSpan = $('<span class="rime-preedit"></span>');
            let previewSpan = $('<span class="rime-preview"></span>');
            let cursorSpan = $('<span class="notice-cursor">‸</span>');
            let replayIcon = $('<i class="fa fa-repeat notice-replay" aria-hidden="true"></i>');

            preeditSpan.append(previewSpan).append(cursorSpan).append(replayIcon);
            caretAnchor.append(preeditSpan);
            stageSpan.append(typeWriterSpan).append(caretAnchor);
            noticeContainer.append(stageSpan);

            // 若窄屏下預編輯區即將超出容器右緣，則暫移至當前行下方並靠右對齊，不推動上方居中正文
            function updatePreeditLayout() {
                preeditSpan.css('transform', '');
                if (!previewSpan.text()) return;
                let anchorLeft = caretAnchor[0].getBoundingClientRect().left;
                let preeditWidth = preeditSpan[0].getBoundingClientRect().width;
                let limitRight = parentHeader[0].getBoundingClientRect().right - 12;
                let overflow = anchorLeft + preeditWidth - limitRight;
                if (overflow > 0) {
                    preeditSpan.css('transform', 'translate(' + (-overflow) + 'px, 1.35em)');
                }
            }

            let preview = {
                set: function(content) {
                    if (typeof content === 'string') {
                        previewSpan.text(content);
                    } else {
                        previewSpan.empty();
                        if (Array.isArray(content)) {
                            for (let node of content) previewSpan.append(node);
                        } else if (content) {
                            previewSpan.append(content);
                        }
                    }
                    updatePreeditLayout();
                },
                clear: function() {
                    previewSpan.empty();
                    updatePreeditLayout();
                }
            };

            let container = typeWriterSpan;
            let activeRunId = 0;
            let isPlaying = false;
            const CANCELLED = Symbol('cancelled');

            async function defaultRenderer(container, sequence, runSleep, preview) {
                await runSleep(800);
                for (let item of sequence) {
                    let buffer = '';
                    for (let char of item.pinyin) {
                        buffer += char;
                        preview.set(buffer);
                        await runSleep(80 + Math.random() * 50);
                    }
                    await runSleep(200);
                    preview.clear();
                    container.append(document.createTextNode(item.hanzi));
                    await runSleep(300);
                }
            }

            async function play(isReplay) {
                let runId = ++activeRunId;
                isPlaying = true;
                stageSpan.removeClass('is-finished').removeAttr('title').attr('tabindex', '-1');

                let firstSleep = true;
                const runSleep = async (ms) => {
                    let delay = (isReplay && firstSleep) ? Math.min(ms, 250) : ms;
                    firstSleep = false;
                    await sleep(delay);
                    if (runId !== activeRunId) throw CANCELLED;
                };

                try {
                    if (isReplay) {
                        typeWriterSpan.addClass('is-fading');
                        await sleep(180);
                        if (runId !== activeRunId) return;
                        typeWriterSpan.empty().removeClass('is-fading');
                        preview.clear();
                    }
                    let renderer = entry.customRenderer || defaultRenderer;
                    await renderer(container, entry.sequence, runSleep, preview);
                    if (runId === activeRunId) {
                        isPlaying = false;
                        stageSpan.addClass('is-finished').attr({
                            'title': '點擊重放',
                            'tabindex': '0'
                        });
                    }
                } catch (err) {
                    if (err !== CANCELLED) throw err;
                }
            }

            function triggerReplay() {
                if (isPlaying) return;
                play(true);
            }

            stageSpan.on('click', triggerReplay);
            stageSpan.on('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerReplay();
                }
            });

            play(false);
        }
        // === B. 普通文字模式 ===
        else if (entry.notice) {
            noticeContainer.text(entry.notice);

            if (entry.linkUrl) {
                noticeContainer.append($('<a/>').attr({
                    'href': entry.linkUrl,
                    'class': entry.linkIcon || 'fa fa-link',
                    'target': '_blank'
                }));
            }
        }

        // === C. 播放器邏輯 ===
        if (entry.strudel) {
            let iframe = $('<iframe></iframe>');
            iframe.attr({
                'src': entry.strudel,
                'allow': 'autoplay; clipboard-write',
                'class': 'strudel-frame'
            });
            noticeContainer.append(iframe);
        }

        return;
    }
})();
