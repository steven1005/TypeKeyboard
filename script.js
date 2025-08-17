$(document).ready(function() {
    // 1. DATA SETUP
    const practiceData = [
        { display: '歡', type: 'ㄏㄨㄢ' }, { display: '迎', type: 'ㄧㄥˊ' }, { display: '來', type: 'ㄌㄞˊ' },
        { display: '到', type: 'ㄉㄠˋ' }, { display: '這', type: 'ㄓㄜˋ' }, { display: '個', type: 'ㄍㄜ˙' },
        { display: '打', type: 'ㄉㄚˇ' }, { display: '字', type: 'ㄗˋ' }, { display: '練', type: 'ㄌㄧㄢˋ' },
        { display: '習', type: 'ㄒㄧˊ' }, { display: '網', type: 'ㄨㄤˇ' }, { display: '站', type: 'ㄓㄢˋ' },
        { display: '希', type: 'ㄒㄧ' }, { display: '望', type: 'ㄨㄤˋ' }, { display: '您', type: 'ㄋㄧㄣˊ' },
        { display: '能', type: 'ㄋㄥˊ' }, { display: '透', type: 'ㄊㄡˋ' }, { display: '過', type: 'ㄍㄨㄛˋ' },
        { display: '練', type: 'ㄌㄧㄢˋ' }, { display: '習', type: 'ㄒㄧˊ' }, { display: '提', type: 'ㄊㄧˊ' },
        { display: '升', type: 'ㄕㄥ' }, { display: '打', type: 'ㄉㄚˇ' }, { display: '字', type: 'ㄗˋ' },
        { display: '速', type: 'ㄙㄨˋ' }, { display: '度', type: 'ㄉㄨˋ' }, { display: '和', type: 'ㄏㄜˊ' },
        { display: '準', type: 'ㄓㄨㄣˇ' }, { display: '確', type: 'ㄑㄩㄝˋ' }, { display: '率', type: 'ㄌㄩˋ' },
        { display: '加', type: 'ㄐㄧㄚ' }, { display: '油', type: 'ㄧㄡˊ' }
    ];
    const displayText = practiceData.map(item => item.display).join('');
    const keyMap = {
        'a': 'ㄇ', 'b': 'ㄖ', 'c': 'ㄏ', 'd': 'ㄎ', 'e': 'ㄍ', 'f': 'ㄑ', 'g': 'ㄕ', 'h': 'ㄘ', 'i': 'ㄛ', 'j': 'ㄨ', 'k': 'ㄜ', 'l': 'ㄠ', 'm': 'ㄩ', 'n': 'ㄙ', 'o': 'ㄟ', 'p': 'ㄣ', 'q': 'ㄆ', 'r': 'ㄐ', 's': 'ㄋ', 't': 'ㄔ', 'u': 'ㄧ', 'v': 'ㄒ', 'w': 'ㄊ', 'x': 'ㄌ', 'y': 'ㄗ', 'z': 'ㄈ',
        '1': 'ㄅ', '2': 'ㄉ', '3': 'ˇ', '4': 'ˋ', '5': 'ㄓ', '6': 'ˊ', '7': '˙', '8': 'ㄚ', '9': 'ㄞ', '0': 'ㄢ',
        '-': 'ㄦ', ';': 'ㄤ', ',': 'ㄝ', '.': 'ㄡ', '/': 'ㄥ'
    };
    const keyboardLayout = [
        [
            { zh: 'ㄅ', en: '1' }, { zh: 'ㄉ', en: '2' }, { zh: 'ˇ', en: '3' }, { zh: 'ˋ', en: '4' }, { zh: 'ㄓ', en: '5' }, { zh: 'ˊ', en: '6' }, { zh: '˙', en: '7' }, { zh: 'ㄚ', en: '8' }, { zh: 'ㄞ', en: '9' }, { zh: 'ㄢ', en: '0' }, { zh: 'ㄦ', en: '-' }
        ],
        [
            { zh: 'ㄆ', en: 'Q' }, { zh: 'ㄊ', en: 'W' }, { zh: 'ㄍ', en: 'E' }, { zh: 'ㄐ', en: 'R' }, { zh: 'ㄔ', en: 'T' }, { zh: 'ㄗ', en: 'Y' }, { zh: 'ㄧ', en: 'U' }, { zh: 'ㄛ', en: 'I' }, { zh: 'ㄟ', en: 'O' }, { zh: 'ㄣ', en: 'P' }
        ],
        [
            { zh: 'ㄇ', en: 'A' }, { zh: 'ㄋ', en: 'S' }, { zh: 'ㄎ', en: 'D' }, { zh: 'ㄑ', en: 'F' }, { zh: 'ㄕ', en: 'G' }, { zh: 'ㄘ', en: 'H' }, { zh: 'ㄨ', en: 'J' }, { zh: 'ㄜ', en: 'K' }, { zh: 'ㄠ', en: 'L' }, { zh: 'ㄤ', en: ';' }
        ],
        [
            { zh: 'ㄈ', en: 'Z' }, { zh: 'ㄌ', en: 'X' }, { zh: 'ㄏ', en: 'C' }, { zh: 'ㄒ', en: 'V' }, { zh: 'ㄖ', en: 'B' }, { zh: 'ㄙ', en: 'N' }, { zh: 'ㄩ', en: 'M' }, { zh: 'ㄝ', en: ',' }, { zh: 'ㄡ', en: '.' }, { zh: 'ㄥ', en: '/' }
        ]
    ];
    const reverseKeyMap = {};
    for (const key in keyMap) {
        const zhuyin = keyMap[key];
        if (!reverseKeyMap[zhuyin]) {
            reverseKeyMap[zhuyin] = key.toUpperCase();
        }
    }

    let currentIndex = 0;
    let startTime;

    // 1. Initialize Text Display
    let textHtml = '';
    for (const char of displayText) {
        textHtml += `<span>${char}</span>`;
    }
    $('#text-to-type').html(textHtml);
    $('#text-to-type span').eq(0).addClass('current');
    updateHint();

    // 2. Generate Virtual Keyboard
    let keyboardHtml = '';
    let rowIndex = 0;
    for (let row of keyboardLayout) {
        keyboardHtml += `<div class="keyboard-row row-${rowIndex}">`;
        for (let key of row) {
            if (key.isSpacer) {
                keyboardHtml += `<div class="key spacer"></div>`;
            } else {
                keyboardHtml += `<div class="key" data-key="${key.zh}">${key.zh}<span class="en-char">${key.en}</span></div>`;
            }
        }
        keyboardHtml += '</div>';
        rowIndex++;
    }
    $('#virtual-keyboard').html(keyboardHtml);

    // 3. Handle Text Input
    $('#text-input').on('input', function() {
        handleInput($(this).val());
    });

    // 4. Handle Virtual Keyboard Click (for IME composition)
    $('.key').on('click', function() {
        // This is now less direct. We can only simulate key presses if the OS supports it, which we can't do.
        // Instead, we can just add the zhuyin to the input to help compose.
        const keyChar = $(this).data('key');
        const currentInput = $('#text-input').val();
        // This won't compose a character, but it shows what was clicked.
        // The user must use their own IME.
        // We can add the character to the input to assist the IME.
        document.execCommand('insertText', false, keyChar);
        $('#text-input').focus();
    });

    // 5. Main input handling function
    function handleInput(inputText) {
        if (!startTime && inputText.length > 0) {
            startTime = new Date();
        }
        currentIndex = inputText.length;

        // Update character classes
        for (let i = 0; i < displayText.length; i++) {
            const charSpan = $('#text-to-type span').eq(i);
            charSpan.removeClass('current correct incorrect');
            if (i < currentIndex) {
                if (inputText[i] === displayText[i]) {
                    charSpan.addClass('correct');
                } else {
                    charSpan.addClass('incorrect');
                }
            } else if (i === currentIndex) {
                charSpan.addClass('current');
            }
        }
        
        updateHint();

        const correctStrokes = $('#text-to-type .correct').length;
        const totalStrokes = inputText.length;

        let accuracy = totalStrokes > 0 ? (correctStrokes / totalStrokes) * 100 : 100;
        $('#accuracy').text(accuracy.toFixed(0));

        if (startTime) {
            let timeElapsed = (new Date() - startTime) / 60000;
            if (timeElapsed > 0) {
                // WPM is based on characters typed
                let wpm = (totalStrokes / timeElapsed);
                $('#wpm').text(wpm.toFixed(0));
            }
        }

        if (currentIndex === displayText.length) {
            setTimeout(function() {
                alert(`完成!\n準確率: ${accuracy.toFixed(0)}%\nWPM: ${$('#wpm').text()}`);
            }, 100);
        }
    }

    // 6. New Hint Logic
    function updateHint() {
        if (currentIndex >= displayText.length) {
            $('#key-hint').html('<span>-</span>');
            return;
        }

        const currentWordData = practiceData[currentIndex];
        if (currentWordData) {
            const hintHtml = currentWordData.type.split('').map(zhuyin =>
                `<span class="hint-key">${zhuyin}(${reverseKeyMap[zhuyin] || '?'})</span>`
            ).join(' ');
            $('#key-hint').html(hintHtml);
        }
    }
});
