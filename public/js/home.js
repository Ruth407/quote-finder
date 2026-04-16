 document.querySelector("#searchByKeywordForm").addEventListener("submit", validateKeywordForm);

            //ensure that keyword had at least 3 characters
            function validateKeywordForm(event) {
                let keyword = document.querySelector("input[name=keyword]").value;
                let error = document.querySelector("#keywordError");

                if (keyword.length < 3) {
                    error.textContent = "Keyword must be at least 3 characters.";
                    error.style.color = "red";
                    event.preventDefault(); //prevents form submission
                }
            }//alert("keyword must be at least 3 characters");