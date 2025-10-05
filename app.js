var messages = document.getElementById("messages")
    var typing = document.getElementById("typing")
    function ReplyLeadBot() {
        if (event.keyCode === 13) {
            var elem = event.target;
            messages.innerHTML += `<div class="flex justify-end"><p class='bg-purple-600 text-white px-3 py-2 rounded-lg inline-block mb-1 max-w-[70%] text-sm'>${elem.value}</p></div>`
            typing.style.display = 'block'
            if (['hii', 'oye', 'kaise hu'].indexOf(elem.value.toLowerCase()) !== -1) {
                setTimeout(function () {
                    messages.innerHTML += `<div class="flex justify-start"><p class='bg-gray-200 text-gray-800 px-3 py-2 rounded-lg inline-block mb-1 max-w-[70%] text-sm'>Hello</p></div>`
                }, 2000)
                setTimeout(function () {
                    messages.innerHTML += `<div class="flex justify-start"><p class='bg-gray-200 text-gray-800 px-3 py-2 rounded-lg inline-block mb-1 max-w-[70%] text-sm'>or bhi ap thk hu</p></div>`
                    typing.style.display = 'none'
                }, 4000)
            }
            else if (['thk', 'fine', 'fit'].indexOf(elem.value.toLowerCase()) !== -1) {
                setTimeout(function () {
                    messages.innerHTML += `<div class="flex justify-start"><p class='bg-gray-200 text-gray-800 px-3 py-2 rounded-lg inline-block mb-1 max-w-[70%] text-sm'>mein or kiya maadat kar sakta hun</p></div>`
                    typing.style.display = 'none'
                }, 2000)
            } else {
                setTimeout(function () {
                    messages.innerHTML += `<div class="flex justify-start"><p class='bg-gray-200 text-gray-800 px-3 py-2 rounded-lg inline-block mb-1 max-w-[70%] text-sm'>yr ap kiya keh rahe hain</p></div>`
                    typing.style.display = 'none'
                }, 2000)
            }
            elem.value = ""
        }
    }