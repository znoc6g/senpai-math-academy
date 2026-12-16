const shortcuts = {
 "0-0": [
  "Keep the first, flip the second",
  "Keep the first number. Change subtraction to addition. Flip the sign of the number you are taking away.",
  "−5 − (−8) = −5 + 8 = 3",
  "Subtracting reverses a move. Taking away a negative moves you right. Leave the first −5 alone. If you take away a positive number instead, move left.",
  "−9 − (−2) becomes…",
  "−9 + 2",
  "9 + 2",
  "Keep −9. The opposite of −2 is +2, so the result is −7."
 ],
 "0-1": [
  "Different signs? Find the gap",
  "When adding opposite signs, ignore the signs for a moment. Subtract the smaller size from the larger size, then use the sign of the larger size.",
  "222 − 165 = 222 − 170 + 5 = 57",
  "The positive 222 cancels all 165 negative units and leaves 57. Equal sizes leave zero. For subtraction, change it to addition first.",
  "−12 + 7",
  "−5",
  "5",
  "12 is farther from zero. Its sign is negative. The gap is 12 − 7 = 5."
 ],
 "0-2": [
  "Decide the sign first",
  "For a product or quotient of two nonzero numbers, matching signs give plus. Different signs give minus. Then multiply or divide their sizes.",
  "−24 ÷ (−6) = 24 ÷ 6 = 4",
  "Multiplying back gives 4 * (−6) = −24. This sign rule belongs to multiplication and division. Never divide by zero.",
  "−6 * 8",
  "−48",
  "48",
  "The signs differ. Six eights make 48, so keep the minus."
 ],
 "0-3": [
  "Look after the division sign",
  "Check the divisor first. Zero there makes division undefined. Zero at the start with a nonzero divisor gives zero.",
  "8 ÷ 0 is undefined",
  "To divide, you need an answer that multiplies by the divisor to make the starting number. No number times 0 gives 8. Even 0 ÷ 0 is undefined because there is no single answer.",
  "0 ÷ (−9)",
  "0",
  "Undefined",
  "The divisor is −9. Zero times −9 gives zero."
 ],
 "0-4": [
  "Start plus change",
  "For any change in height, temperature or balance, give the start and the change separate signs. Always add the signed change.",
  "−197 + 550 = 550 − 200 + 3 = 353",
  "Below zero describes where you start. A rise describes which way you move. Taking off 200 instead of 197 means putting 3 back.",
  "Start 40 ft below zero. Rise 15 ft.",
  "−25 ft",
  "55 ft",
  "The start is −40. The change is +15. You still have 25 feet to go to reach zero."
 ],
 "0-5": [
  "Same signs? Add the sizes",
  "When adding numbers with the same sign, add their sizes and keep that sign. For a plus followed by a negative, you can write a single minus.",
  "−6 + (−4) = −6 − 4 = −10",
  "Both moves go left. Two negatives give a positive when you multiply them. Adding two negatives keeps the total negative.",
  "−8 + (−5)",
  "−13",
  "13",
  "Both amounts are negative. Add 8 and 5, then keep the minus sign."
 ],
 "1-0": [
  "Reduce in one pass",
  "For a fraction with whole-number parts and a nonzero bottom, divide both by their greatest common factor. Keep any minus sign in front.",
  "20 ÷ 2 = 10 and 18 ÷ 2 = 9 → 10/9",
  "The greatest common factor is the largest number that divides both evenly. Dividing both parts by it keeps the value and removes every shared factor. If it is 1, stop.",
  "Reduce 18/24 using the largest shared factor.",
  "Divide both by 6",
  "Divide both by 3",
  "Both moves are legal. Only 6 finishes in one pass. Dividing by 3 leaves 6/8, which still reduces to 3/4."
 ],
 "1-1": [
  "Cross, add, multiply",
  "For any two fractions, multiply each top by the opposite bottom. Add those products for the new top. Multiply the two bottoms for the new bottom. Reduce at the end.",
  "(−2 * 3 + 1 * 5)/(5 * 3) = (−6 + 5)/15 = −1/15",
  "This makes equal-size pieces even if the new bottom is bigger than necessary. Keep a negative attached to its number. If the bottoms already match, just add the tops and keep that bottom.",
  "1/2 + 1/3 = ?",
  "5/6",
  "2/5",
  "The top is 1 * 3 + 1 * 2 = 5. The bottom is 2 * 3 = 6."
 ],
 "1-2": [
  "Cross, subtract, multiply",
  "For any two fractions, multiply the left top by the right bottom first. Subtract the right top times the left bottom. Put the result over the product of the bottoms, then reduce.",
  "(5 * 4 − 1 * 6)/(6 * 4) = 14/24 = 7/12",
  "Both fractions now use the same size pieces. Keep the left product first even when it is smaller. Matching denominators let you subtract just the tops.",
  "1/3 − 1/2",
  "−1/6",
  "1/6",
  "Left first gives 1 * 2 − 1 * 3 = −1. The bottom is 3 * 2 = 6."
 ],
 "1-3": [
  "Cancel before multiplying",
  "In a product of fractions, divide any top factor and any bottom factor by the same nonzero number. Then multiply across. Turn mixed numbers into single fractions first.",
  "−3/4 * 2/9 = −1/2 * 1/3 = −1/6",
  "Divide 3 and 9 by 3, then 2 and 4 by 2. This removes a factor of one. Never cancel separate pieces across addition or subtraction.",
  "Where can you cancel the two 5s?",
  "2/5 * 5/7",
  "2/5 + 5/7",
  "Multiplication puts both 5s in one fraction as matching factors. The product is 2/7."
 ],
 "1-4": [
  "Keep, change, flip",
  "For division by any nonzero fraction, keep the first fraction, change ÷ to *, and flip only the second fraction. Then cancel matching factors.",
  "2/3 ÷ 4/5 = 2/3 * 5/4 = 5/6",
  "The flipped fraction undoes multiplication by the divisor. A whole number can be written over 1. A fraction worth zero cannot be flipped.",
  "3 ÷ 2/5 becomes…",
  "3/1 * 5/2",
  "1/3 * 2/5",
  "Only the divisor 2/5 flips. Three stays three. The answer is 15/2."
 ],
 "2-0": [
  "Use the last digit or digit sum",
  "For whole numbers, test 2 by looking for an even last digit, 5 by a last digit of 0 or 5, and 10 by a last digit of 0. For 3 or 9, add the digits and test that sum.",
  "234 → 2 + 3 + 4 = 9 → divisible by 9",
  "For 3 and 9, adding the digits preserves the remainder. You can repeat the sum. For 6, both the 2 and 3 tests must pass.",
  "Which number divides evenly by 9?",
  "729",
  "723",
  "7 + 2 + 9 = 18, which divides by 9. The digits of 723 add to 12, so 723 divides by 3 but fails the 9 test."
 ],
 "2-1": [
  "Stop when the next square is too big",
  "For a whole number above 1, test prime divisors in order starting at 2. Stop when a divisor times itself exceeds the number. If none divided evenly, it is prime.",
  "2 does not divide 21 → 3 * 7 = 21 → composite",
  "Factors come in pairs. One must be at or below the square root. Test an exact square too. Zero and one are neither prime nor composite.",
  "Can you skip testing 7 for 49?",
  "No",
  "Yes",
  "7 * 7 equals 49. Only stop when the square is bigger. 49 is composite."
 ],
 "2-2": [
  "Replace repeated subtraction with remainders",
  "For two positive whole numbers, divide the bigger by the smaller. Replace the bigger by the remainder. Repeat until the remainder is zero. The last divisor is the GCF.",
  "25 ÷ 9 = 2 R7 → 9 ÷ 7 = 1 R2 → 7 ÷ 2 = 3 R1 → 2 ÷ 1 = 2 R0",
  "R means leftover. Subtracting full groups at once preserves the common factors. Once the leftover is 1, you already know the GCF is 1.",
  "After 30 ÷ 12 = 2 R6, which pair comes next?",
  "12 and 6",
  "30 and 2",
  "Keep the divisor and the remainder. 12 ÷ 6 leaves zero, so 6 is the GCF."
 ],
 "2-3": [
  "Divide first, then multiply",
  "For two positive denominators, divide the first by their GCF, then multiply by the second. This gives the smallest shared denominator.",
  "6 ÷ 2 * 8 = 3 * 8 = 24",
  "The GCF of 6 and 8 is 2. Dividing first removes the shared part counted twice. If the larger number is already a multiple of the smaller, just use the larger.",
  "Smallest shared bottom for 4 and 12?",
  "12",
  "48",
  "12 already divides evenly by 4 and 12. The product 48 works but is larger than necessary."
 ],
 "2-4": [
  "Break a hard division into easy ones",
  "For a nonzero divisor, split the number being divided into two amounts you can divide easily. Divide both by the same divisor and add the results.",
  "105 ÷ 3 = 90 ÷ 3 + 15 ÷ 3 = 30 + 5 = 35",
  "The groups from both chunks combine. Now 12 ÷ 3 = 4, so 12/105 reduces to 4/35. Check 35 * 3 = 105.",
  "Which split gives 84 ÷ 4?",
  "80 ÷ 4 + 4 ÷ 4",
  "80 ÷ 4 + 4",
  "Every piece must be divided by 4. That gives 20 + 1 = 21."
 ],
 "2-5": [
  "Get two answers from one GCF",
  "For two positive whole numbers, find the GCF once. Divide either number by it and multiply by the other to get the LCM.",
  "GCF = 6 → 12 ÷ 6 * 18 = 36",
  "Shared prime factors count once in the LCM. Check by multiplying the GCF by the LCM. It should equal the product of the originals, here 6 * 36 = 12 * 18.",
  "GCF of 8 and 12 is 4. What is their LCM?",
  "24",
  "96",
  "8 ÷ 4 = 2. Then 2 * 12 = 24. Using 96 would count the shared 4 twice."
 ],
 "3-0": [
  "Count gaps, then divide",
  "For evenly spaced marks, count both end marks and subtract 1. Divide the distance between the labeled ends by that number of gaps. Add one gap for each step right on an increasing line.",
  "5 marks − 1 = 4 gaps → (1 − 0) ÷ 4 = 1/4",
  "The starting mark uses no step. If the line starts somewhere other than zero, add the gap size to the starting value.",
  "Four marks from 2 to 8 inclusive. First mark after 2?",
  "4",
  "2",
  "There are 3 gaps. Each is (8 − 2) ÷ 3 = 2. Start at 2 and add 2 to reach 4."
 ],
 "3-1": [
  "Multiply, add, keep",
  "For a positive mixed number, multiply the whole part by the bottom, add the top, then keep the same bottom. For a negative mixed number, convert the size and put the minus on the entire result.",
  "2 * 5 + 3 = 13 → 13/5",
  "Each whole contains five fifths. Two wholes supply ten pieces and the extra fraction supplies three.",
  "Write −2 1/3 as one fraction.",
  "−7/3",
  "−5/3",
  "The minus applies to the entire mixed number. Two threes plus one gives seven pieces. Put the minus back."
 ],
 "3-2": [
  "Whole, leftover, same bottom",
  "For a positive improper fraction, divide the top by the bottom. The answer before the remainder is the whole part. Put the leftover over the same bottom. Drop a zero remainder.",
  "17 ÷ 5 = 3 R2 → 3 2/5",
  "Three full groups of five use 15. Two fifths remain. For a negative fraction, convert its size first and put the minus back on the full result.",
  "Write 22/7 as a mixed number.",
  "3 1/7",
  "3 7/1",
  "Three sevens use 21. One piece remains and each piece is still a seventh."
 ],
 "3-3": [
  "Add the wholes and carry",
  "For positive mixed numbers, add the wholes separately. Match the bottoms, add the tops, then trade every full group of pieces for one whole.",
  "2 + 1 = 3 → 4/5 + 3/5 = 1 2/5 → 4 2/5",
  "Each five fifths earns one more whole. If signs get complicated, convert both numbers to single signed fractions first.",
  "1 3/4 + 2 2/4",
  "4 1/4",
  "3 1/4",
  "Three wholes plus five quarters gives four wholes and one quarter."
 ],
 "3-4": [
  "Skip borrowing",
  "Convert both mixed numbers to single fractions. Match denominators, subtract the tops in order, then reduce. This also works when the answer is negative.",
  "21/4 − 11/4 = 10/4 = 2 1/2",
  "5 * 4 + 1 gives 21 quarters. 2 * 4 + 3 gives 11 quarters. The bottom stays 4 because you are counting quarters. Match the bottoms first if they differ.",
  "2 1/3 − 1 2/3",
  "2/3",
  "1 1/3",
  "In thirds this is 7/3 − 5/3. Subtract 7 − 5 and keep the 3 below."
 ],
 "3-5": [
  "Compare the sizes",
  "With a positive bottom, compare the size of the top to the bottom. Smaller means proper. Equal or bigger means improper. A whole written with a proper fraction is mixed.",
  "7 > 4 → 7/4 is improper",
  "Four fourths already make one whole. The label describes how the number is written. A single fraction equal to 1 still counts as improper.",
  "How is 8/8 written?",
  "Improper",
  "Proper",
  "The two numbers are equal, so the value is exactly 1."
 ],
 "4-0": [
  "Keep the power on the bigger side",
  "For division of the same nonzero base with whole-number exponents, subtract the smaller exponent from the larger one. Put the remaining power on the side that had more copies. Equal powers give 1.",
  "7 − 3 = 4 → 1/y⁴",
  "Three matching copies cancel. Four remain below. Put 1 above the bar. A small fraction inside the exponent would mean a root.",
  "Simplify x²/x⁶ for x ≠ 0.",
  "1/x⁴",
  "x⁴",
  "The bottom has six copies and the top has two. Four survive on the bottom."
 ],
 "4-1": [
  "Write the invisible 1",
  "When dividing powers of the same nonzero base, subtract the bottom exponent from the top exponent. A plain letter has exponent 1. A negative result puts the power below 1.",
  "x⁵ ÷ x¹ = x⁴",
  "A single x means one factor of x. This subtraction rule requires division and matching bases. Adding powers follows different rules.",
  "For nonzero t, simplify t/t⁵.",
  "1/t⁴",
  "t⁴",
  "The top has one t. One minus five is negative four, which means 1/t⁴."
 ],
 "4-2": [
  "Circle what gets repeated",
  "For a negative base in parentheses and a positive whole exponent, even gives positive and odd gives negative. If the minus is outside the power, apply it last.",
  "(−3)² = 9 but −3² = −9",
  "Each pair of negative factors gives a positive product. Without parentheses the outside minus appears only once.",
  "What is −4²?",
  "−16",
  "16",
  "Only 4 is squared. Write −(4 * 4). Squaring (−4) instead would give 16."
 ],
 "4-3": [
  "Send the power to both parts",
  "If a whole fraction is in parentheses, raise the top and bottom separately to the outside positive whole power. Include any sign inside the parentheses.",
  "(−2)² = 4 and 3² = 9 → 4/9",
  "Each copy supplies one top and one bottom. The same shortcut fails for a sum inside parentheses.",
  "What is (−1/2)³?",
  "−1/8",
  "−1/6",
  "Three negative copies stay negative. The bottom is 2 * 2 * 2 = 8."
 ],
 "4-4": [
  "Move the decimal",
  "For multiplication by 10 to an integer power, move the decimal right for a positive exponent and left for a negative one. The number of places is the size of the exponent.",
  "10⁻³ = 1 * 10⁻³ → 0.1 → 0.01 → 0.001",
  "Moving left once divides by 10. Fill empty places with zeros. An exponent of zero leaves the number unchanged.",
  "4.5 * 10⁻²",
  "0.045",
  "450",
  "Start at 4.5. Move left once to 0.45 and again to 0.045."
 ],
 "5-0": [
  "Ties go left to right",
  "Within a group, finish powers first. Multiply and divide from left to right. Then add and subtract from left to right.",
  "36 ÷ 6 * 3 = 6 * 3 = 18",
  "Multiplication and division share priority. Parentheses or a fraction bar can change the grouping.",
  "20 ÷ 5 * 2",
  "8",
  "2",
  "Divide first because it comes first. Only 20 ÷ (5 * 2) gives 2."
 ],
 "5-1": [
  "Cross out one finished piece",
  "Work from the innermost group out. Replace one finished part at a time. Do powers, then multiplication and division, then addition and subtraction. Break ties from the left.",
  "2 + 3 * 3² → 2 + 3 * 9 → 2 + 27 = 29",
  "Keep every sign and number outside the part you simplified. The small 2 means two copies multiplied together.",
  "4 + 2 * (5 − 2)²",
  "22",
  "36",
  "The group gives 3. Square it to get 9. Multiply by 2 before adding 4."
 ],
 "5-2": [
  "Treat the bar like brackets",
  "Evaluate the entire top and the entire bottom separately. Check for a zero bottom before dividing.",
  "(4 + 8) ÷ (4 − 1) = 12 ÷ 3 = 4",
  "The bar groups everything on each side. Only common factors can cancel. You cannot cross out the x in two sums.",
  "At x = 1, what is (x + 8)/(x − 1)?",
  "Undefined",
  "9",
  "The bottom is 1 − 1 = 0. Division by zero has no defined value."
 ],
 "6-0": [
  "Halve twice to divide by 4",
  "For any number divided by 4, cut it in half twice. Divide by 8 by halving three times. Keep halves or decimals until the end.",
  "156 ÷ 2 = 78 → 78 ÷ 2 = 39",
  "Two groups of two make four. Check with 39 * 4 = 156. For other divisors, use factors whose product is the divisor.",
  "54 ÷ 4",
  "13.5",
  "13",
  "Half of 54 is 27. Half of 27 is 13.5. Do not throw away the half."
 ],
 "6-1": [
  "Find the nearest multiple below",
  "For a nonnegative whole amount and positive whole divisor, take the largest multiple that fits. Subtract it to get the remainder. The leftover must be smaller than the divisor.",
  "5 * 17 = 85 → 87 − 85 = 2 → 17 R2",
  "A leftover at least as big as the divisor means another group fits. Check by multiplying the quotient by the divisor and adding the remainder.",
  "Which is finished for 38 ÷ 6?",
  "6 R2",
  "5 R8",
  "Both total 38, but eight leftovers contain another six. That leaves two."
 ],
 "6-2": [
  "Move both numbers equally",
  "For subtraction, add or subtract the same amount on both sides of the minus sign to make the second number easy. The gap stays the same.",
  "81 − 12 = 79 − 10 = 69",
  "Taking 2 from both numbers preserves their distance. Try it with bigger numbers too. Add 17 to both numbers in 650 − 483 to get 667 − 500 = 167.",
  "Which equals 92 − 19?",
  "93 − 20",
  "91 − 20",
  "Add 1 to both numbers. The difference stays 73."
 ],
 "7-0": [
  "Look just one place right",
  "For ordinary school rounding of positive numbers, find the requested place. The next digit alone decides. Keep for 0–4, raise by one for 5–9. Fill lower whole-number places with zeros.",
  "4,682 → hundreds digit 6 → next digit 8 → 4,700",
  "The tens digit tells you whether you are at least halfway to the next hundred. Round once directly to the requested place.",
  "Round 1,449 to the nearest hundred.",
  "1,400",
  "1,500",
  "The tens digit is 4. Rounding to tens first would change the original problem."
 ],
 "7-1": [
  "Shift, round, shift back",
  "For positive decimals rounded to hundredths, multiply by 100, round to a whole number, then divide by 100. Use 10 for tenths or 1000 for thousandths.",
  "3.496 * 100 = 349.6 → 350 ÷ 100 = 3.50",
  "The shift puts the digit you need in the ones place. Carry through any 9s. Keep the final zero when showing precision.",
  "Round 9.996 to hundredths.",
  "10.00",
  "9.99",
  "The thousandths digit is 6. Add one hundredth to 9.99, carrying all the way to 10.00."
 ],
 "7-2": [
  "Count decimal places",
  "For a decimal that ends, copy its digits without the point over a 1 followed by one zero for each decimal place. Then reduce.",
  "0.375 = 375/1000 = 3/8",
  "The last digit is in the thousandths place. Count zeros immediately after the decimal too. A repeating decimal needs a different method.",
  "Write 0.04 as a reduced fraction.",
  "1/25",
  "2/5",
  "Two decimal places give 4/100. Divide both parts by 4."
 ],
 "7-3": [
  "Two places for percent",
  "Decimal to percent means move the decimal two places right and add the percent sign. Percent to decimal means move it two places left and remove the sign.",
  "0.65 = 65% = 65/100 = 13/20",
  "Percent means per hundred. A number above one can give more than 100%. The fraction can be reduced after writing it over 100.",
  "Write 0.007 as a percent.",
  "0.7%",
  "7%",
  "Move the point exactly twice. The first move gives 0.07 and the second gives 0.7."
 ],
 "8-0": [
  "Divide by the top, multiply by the bottom",
  "If one side is just a nonzero fraction times x, divide the other side by the top number and multiply by the bottom number. Keep any negative sign.",
  "24 ÷ 4 = 6 → 6 * 3 = 18",
  "This multiplies both sides by the reciprocal. It works even if the first division gives a fraction. If other terms are added to x’s term, isolate that term first.",
  "Solve (5/2) * x = 30.",
  "12",
  "75",
  "Divide 30 by 5 to get 6, then multiply by 2. Check that 5/2 * 12 = 30."
 ],
 "8-1": [
  "Multiply by the flipped coefficient",
  "When a nonzero fraction times x equals a fraction, flip only the fraction multiplying x. Multiply it by the right side and reduce.",
  "x = 4/3 * 5/2 = 20/6 = 10/3",
  "The original fraction times its flip equals 1. The right side stays in its original order. Check by putting 10/3 back into the first equation.",
  "Solve (2/5) * x = 3/4.",
  "15/8",
  "3/10",
  "Use 5/2 * 3/4. Multiplying by the unflipped 2/5 would leave x attached to a factor."
 ],
 "9-0": [
  "Check without solving",
  "To test a proposed solution, put it in parentheses wherever the letter appears. Work out both sides separately. One mismatch is enough to reject it.",
  "36 ÷ 9 + 6 = 4 + 6 = 10 → 14 ≠ 10",
  "Replacing the letter must leave every operation in place. A failed check rules out that value only. An undefined side also fails.",
  "Does x = 20 work in 8 = x/4 + 3?",
  "Yes",
  "No",
  "20 ÷ 4 + 3 = 5 + 3 = 8. Both sides match."
 ],
 "9-1": [
  "Carry the outside sign",
  "When a signed number is next to parentheses, write a star between them. Finish inside first, then multiply by the entire signed number.",
  "−8 * (8 + 4) = −8 * 12 = −96",
  "A negative times a positive is negative. A negative times a negative is positive. If the group is zero the product is zero.",
  "Evaluate −3(2 − 7).",
  "15",
  "−15",
  "Inside gives −5. The signed number outside is −3. Two negative factors give positive 15."
 ],
 "9-2": [
  "Wrap every replacement",
  "When a letter stands for a negative value, put the entire signed value in parentheses before applying a power. Keep every other symbol in place.",
  "−5 + 8 * (−2)² = −5 + 32 = 27",
  "The square applies to the value replacing x. With a minus outside x², that outside sign still waits until after the power.",
  "If x = −3, what is −x²?",
  "−9",
  "9",
  "Write −(−3)². The square gives 9, then the outside minus gives −9."
 ],
 "10-0": [
  "Translate one phrase at a time",
  "For “the product of A and B is C,” write A * B = C. Use + for a sum, and keep the order for a difference or quotient.",
  "The product of 7 and d is 42 → 7 * d = 42",
  "Product names the operation. “Is” gives the equals sign. Read the full phrase because wording such as “less than” can reverse the order.",
  "Which means five less than d?",
  "d − 5",
  "5 − d",
  "Start with d and remove 5. Try d = 20. Five less gives 15."
 ],
 "10-1": [
  "Divide by the bottom first",
  "To find a fraction of a quantity, divide by the bottom to get one piece, then multiply by the top. You can multiply first if it is easier.",
  "28 ÷ 7 = 4 → 4 * 3 = 12",
  "The bottom tells you the number of equal parts. The top tells you how many to keep. Keep exact fractions until the last step.",
  "Find 3/8 of 32.",
  "12",
  "24",
  "32 ÷ 8 = 4 per piece. Three pieces make 12."
 ],
 "11-0": [
  "Missing whole? Divide by the rate",
  "When you know the part and a nonzero percent, divide the part by the percent written as a decimal. Equivalently, multiply the part by 100 and divide by the percent number.",
  "33 ÷ 0.75 = 3300 ÷ 75 = 44",
  "The part equals the whole times the rate. Divide to undo that multiplication. A rate of zero cannot tell you a unique whole.",
  "45% of what number is 27?",
  "60",
  "12.15",
  "27 ÷ 0.45 = 60. Check with 60 * 0.45 = 27."
 ],
 "11-1": [
  "Missing percent? Part over whole",
  "When you know the part and a nonzero whole, divide the part by the whole. Multiply by 100 to get the percent number.",
  "17 ÷ 68 = 0.25 → 0.25 * 100 = 25 → 25%",
  "The whole belongs underneath. If the part exceeds a positive whole, a result above 100% is possible.",
  "18 is what percent of 30?",
  "60%",
  "1.67%",
  "18 ÷ 30 = 0.6. Move the decimal two places right to get 60%."
 ],
 "11-2": [
  "Swap the percent and the number",
  "For “A% of B,” you can always calculate “B% of A” instead. Pick the easier order. You can also multiply the whole by the decimal rate.",
  "35% of 80 = 80% of 35 = 35 − 7 = 28",
  "Both orders multiply the same two numbers and divide by 100. Here 80% means keep all except one fifth. Use the swap for finding a part, not for a missing whole.",
  "What is 16% of 25?",
  "4",
  "40",
  "Swap to 25% of 16. A quarter of 16 is 4."
 ],
 "11-3": [
  "Turn the fraction into division",
  "For any fraction with a nonzero bottom, multiply the top by 100, then divide by the bottom. Add the percent sign to the result.",
  "3 * 100 ÷ 8 = 300 ÷ 8 = 37.5 → 37.5%",
  "Multiplying first avoids rounding a decimal too early. If the answer repeats, round only at the end as requested.",
  "Write 7/20 as a percent.",
  "35%",
  "0.35%",
  "700 ÷ 20 = 35. The decimal 0.35 and the percent 35% represent the same value."
 ],
 "11-4": [
  "Pay the percent left",
  "For one percent discount, subtract the discount rate from 100%. Multiply the original price by that remaining rate in decimal form.",
  "100% − 85% = 15% → $91 * 0.15 = $13.65",
  "The amount off and the price paid add up to the original. For successive discounts, use the new price each time. Apply any tax separately.",
  "A $60 bag is 25% off. What do you pay before tax?",
  "$45",
  "$15",
  "Keep 75% of $60. The $15 is what you save."
 ]
};
const quickState = new Map();
function shortcutChoices(c){
 const [,,,,q,right,wrong,why]=shortcuts[c.id];
 if(!quickState.has(c.id))quickState.set(c.id,{options:shuffled([right,wrong])});
 const state=quickState.get(c.id);
 const solved=state.value===right;
 return '<div class="fast-test"><span class="count">Try different numbers · Ungraded</span>'+formula(q,'long')+
 '<div class="minipicks">'+state.options.map((v,i)=>btn('quick:'+i,math(v),'btn'+(state.value===v?(solved?' good':' bad'):''),solved?'disabled':'')).join('')+'</div>'+
 '<div aria-live="polite">'+(state.value?'<div class="feedback '+(solved?'good':'bad')+'"><b>'+(solved?'Correct!':'Let’s check that.')+'</b><p>'+math(why)+'</p></div>'+btn('retryshort','Try again','text'):'')+'</div></div>';
}
function shortcutView(c){
 const [title,rule,example,why]=shortcuts[c.id];
 return '<section class="shortcut"><div class="split"><span class="label">'+icon('bolt')+' Shortcut</span>'+btn('directory','All shortcuts','text')+'</div><h3>'+math(title)+'</h3><p>'+math(rule)+'</p>'+
 '<div class="worked"><small>Original problem</small>'+formula(c.prompt)+'<small>Short way</small>'+example.split(' → ').map(t=>formula(t)).join('')+'</div>'+
 '<p class="explain">'+math(why)+'</p><div id="fast-test">'+shortcutChoices(c)+'</div><div class="actions">'+btn('tab:0',icon('steps')+'Guide me','btn')+btn('tab:2',icon('pen')+'Practice','btn primary')+'</div></section>';
}
function shortcutList(value=''){
 const query=value.trim().toLowerCase();
 const found=rows.filter(c=>[c.name,c.prompt,lessons[c.i].title,...shortcuts[c.id].slice(0,4)].join(' ').toLowerCase().includes(query));
 return found.length?found.map(c=>btn('jumpquick:'+c.id,tile(c.i)+'<span>'+math(shortcuts[c.id][0])+'<small>'+lessons[c.i].title+' · '+c.name+'</small></span>'+icon('next'),'item')).join(''):'<p>No matches. Try “fraction”, “sign” or “percent”.</p>';
}
function openDirectory(){
 popup('All shortcuts','<input type="search" id="quicksearch" aria-label="Search shortcuts" placeholder="Search by rule or topic"><div id="quicklist">'+shortcutList()+'</div>');
 $('#quicksearch').addEventListener('input',e=>$('#quicklist').innerHTML=shortcutList(e.target.value));
}
