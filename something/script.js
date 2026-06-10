 function generateText() {
            const textInput = document.getElementById('textInput').value.trim();
            const countInput = parseInt(document.getElementById('countInput').value);
            const outputBox = document.getElementById('outputBox');
            const copyBtn = document.getElementById('copyBtn');
            const stats = document.getElementById('stats');

            if (!textInput) {
                alert('Please enter some text!');
                document.getElementById('textInput').focus();
                return;
            }

            if (!countInput || countInput < 1) {
                alert('Please enter a valid number (at least 1)!');
                document.getElementById('countInput').focus();
                return;
            }

            if (countInput > 10000) {
                alert('Maximum repetitions is 10,000!');
                document.getElementById('countInput').value = 10000;
                return;
            }

            let result = '';
            for (let i = 0; i < countInput; i++) {
                result += textInput;
                if (i < countInput - 1) {
                    result += ' ';
                }
            }

            outputBox.textContent = result;
            outputBox.classList.add('active');
            copyBtn.classList.add('active');

            const charCount = result.length;
            const wordCount = countInput;
            document.getElementById('statCount').textContent = countInput;
            document.getElementById('statChars').textContent = charCount.toLocaleString();
            document.getElementById('statWords').textContent = wordCount;
            stats.style.display = 'flex';
        }

        function copyToClipboard() {
            const outputBox = document.getElementById('outputBox');
            const text = outputBox.textContent;

            navigator.clipboard.writeText(text).then(() => {
                const copyBtn = document.getElementById('copyBtn');
                const originalText = copyBtn.textContent;
                copyBtn.textContent = '✅ Copied!';
                copyBtn.style.background = '#4CAF50';

                setTimeout(() => {
                    copyBtn.textContent = originalText;
                    copyBtn.style.background = '#4CAF50';
                }, 2000);
            }).catch(err => {
                alert('Failed to copy text!');
                console.error('Copy error:', err);
            });
        }

        function clearAll() {
            document.getElementById('textInput').value = '';
            document.getElementById('countInput').value = '1';
            document.getElementById('outputBox').textContent = '';
            document.getElementById('outputBox').classList.remove('active');
            document.getElementById('copyBtn').classList.remove('active');
            document.getElementById('stats').style.display = 'none';
            document.getElementById('textInput').focus();
        }

        // Allow Enter key to generate
        document.getElementById('textInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') generateText();
        });

        document.getElementById('countInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') generateText();
        });