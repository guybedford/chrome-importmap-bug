import { version as version1 } from "/scope/vue2/test1.js";
import { version as version2 } from "/scope/test2.js";

console.log("test1.js (from /scope/vue2/) version:", version1);
console.log("test2.js (from /scope/) version:", version2);

// Display results in HTML
document.getElementById("version1").textContent = version1;
document.getElementById("version2").textContent = version2;

// Check and display status
if (version1 === "vue2") {
    document.getElementById("status1").innerHTML = '<span class="success">✓</span>';
} else {
    document.getElementById("status1").innerHTML = '<span class="error">✗</span>';
}

if (version2 === "vue3") {
    document.getElementById("status2").innerHTML = '<span class="success">✓</span>';
} else {
    document.getElementById("status2").innerHTML = '<span class="error">✗</span>';
}
