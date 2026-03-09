function haveTask() {

    var gzdw = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(2) > td:nth-child(2) > div > div > div > input")

    var sqr = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(2) > td:nth-child(4) > div > div > div > input")

    var lxfs = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(2) > td:nth-child(6) > div > div > div > input")

    var gcxz = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(3) > td:nth-child(2) > div > div > div > div.el-input.el-input--small.is-disabled.el-input--suffix > input")

    var tdlx = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(3) > td:nth-child(4) > div > div > div > div.el-input.el-input--small.is-disabled.el-input--suffix > input")

    var yjhbgyy = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(4) > td:nth-child(4) > div > div > div > div.el-input.el-input--small.is-disabled.el-input--suffix > input")

    var sblb = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(4) > td:nth-child(6) > div > div > div > div.el-input.el-input--small.is-disabled.el-input--suffix > input")


    var gzxz = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(5) > td:nth-child(2) > div > div > div > div.el-input.el-input--small.is-disabled.el-input--suffix > input")


    var dydj = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(5) > td:nth-child(4) > div > div > div > div.el-input.el-input--small.is-disabled.el-input--suffix > input")

    var ddgx =document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(5) > td:nth-child(6) > div > div > div > div.el-input.el-input--small.is-disabled.el-input--suffix > input")

    var sgsl = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(6) > td:nth-child(2) > div > div > div > input")


    var ywdw = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(7) > td.col-con > div > div > div > input")


    var sqgzkssj = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(10) > td:nth-child(2) > div > div > div > input")

    var sqgzjssj = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(10) > td:nth-child(4) > div > div > div > input")

    var gznr = document.querySelector("#app > div > div.main-container-dcloud.hasTagsView > section > div > div.el-dialog__wrapper.this_el_dialog > div > div.el-dialog__body > div.details > div.details-content > div.dc-left > form:nth-child(1) > table > tr:nth-child(11) > td.col-con > div > div > div > textarea")

    var task = {
        gzdw: gzdw.value,
        sqr: sqr.value,
        lxfs: lxfs.value,
        gcxz: gcxz.value,
        tdlx: tdlx.value,
        yjhbgyy: yjhbgyy.value,
        sblb: sblb.value,
        gzxz: gzxz.value,
        dydj: dydj.value,
        ddgx: ddgx.value,
        sgsl: sgsl.value,
        ywdw: ywdw.value,
        sqgzkssj: sqgzkssj.value,
        sqgzjssj: sqgzjssj.value,
        gznr: gznr.value,
    }

    return JSON.stringify(task)
}


var temp = ''

function doTask() {
    var task = JSON.parse(temp)


    var gzdw = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(4) > div > div > div > div > div > input")
    gzdw.value = task.gzdw

    var sqr = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(5) > div > div > div > input")
    sqr.value = task.sqr


    var lxfs = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(6) > div > div > div > input")
    lxfs.value = task.lxfs


    var gcxz = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(8) > div > div > div > div.el-input.el-input--small.el-input--suffix > input")
    gcxz.value = task.gcxz


    var tdlx = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(9) > div > div > div > div > input")
    tdlx.value = task.tdlx


    var yjhbgyy = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(12) > div > div > div > div.el-input.el-input--small.el-input--suffix > input")
    yjhbgyy.value = task.yjhbgyy


    var sblb = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(13) > div > div > div > div.el-input.el-input--small.el-input--suffix > input")
    sblb.value = task.sblb


    var gzxz = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(14) > div > div > div > div.el-input.el-input--small.el-input--suffix > input")
    gzxz.value = task.gzxz


    var dydj = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(15) > div > div > div.el-select.el-select--small > div > input")
    dydj.value = task.dydj


    var ddgx = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(16) > div > div > div > div > input")
    ddgx.value = task.ddgx


    var sgsl = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(17) > div > div > div > input")
    sgsl.value = task.sgsl


    var ywdw = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(21) > div > div > div > input")

    ywdw.value = task.ywdw


    var sqgzkssj = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(25) > div > div:nth-child(1) > div > div > input")

    sqgzkssj.value = task.sqgzkssj.replaceAll("2025", "2026")


    var sqgzjssj = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(25) > div > div:nth-child(2) > div > div > input")
    sqgzjssj.value = task.sqgzjssj.replaceAll("2025", "2026")


    var gznr = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(26) > div > div > div > textarea")
    gznr.value = task.gznr

    var bh = document.querySelector("body > div.el-dialog__wrapper.newFormDialog > div > div.el-dialog__body > div.total-content > div > form > div:nth-child(1) > div:nth-child(1) > div > div > div > input")

    return bh.value
}


