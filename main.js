const str = `
010-1234-5678
thesecon@gmail.com
https://www.omdbapi.com/?apikey=7035c60c&s=frozen
The quick brown fox jumps over the lazy dog.
abbcccdddd
http://www.naver.com
동해물과 백두산이
`
console.log(
    //str.match(/.+(?=@)/g)
    str.match(/(?<=@).+/g)
)

// console.log(
//     str.match(/\bf\w{1,}\b/g)
// )

// console.log(
//     str.match(/\w/g)
// )

// console.log(
//     str.match(/[가-힣]{1,}/g)
// )

// console.log(
//     str.match(/[0-9]{3}-[0-9]{3,4}-[0-9]{4}/g)
// )

// console.log(
//     str.match(/\b\w{2,3}\b/g)
// )
// console.log(
//     str.match(/https?/g)
// )

// console.log(
//     str.match(/fox|dog/g)
// )

// console.log(
//     str.match(/d$/gm)
// )

// console.log(
//     str.match(/d$/gm)
// )

//console.log(str.match(/\.$/gim))


// const regexp = /fox/gi
// //console.log(regexp.test(str))
// console.log(str.replace(regexp, "cat"))
//console.log(str) //replace가 원본을 바꾸진 않음


//const regexp = new RegExp('the','gi')
//const regexp = /the/gi
//console.log(str.match(regexp))

