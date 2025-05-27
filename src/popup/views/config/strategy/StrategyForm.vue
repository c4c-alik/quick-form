<template>
    <el-dialog v-model="dialogVisible" :title="formTitle" width="500">
        <el-form :model="labelForm" label-suffix=":" :rules="rules" ref="formRef">
            <el-form-item :label="i18n('Label')" prop="label" :label-width="formLabelWidth">
                <el-input autocomplete="off" v-model="labelForm.label"
                          :placeholder="i18n('PleaseEnterA') + i18n('Label')"/>
            </el-form-item>
            <el-form-item :label="i18n('Type')" prop="type" :label-width="formLabelWidth">
                <el-select :placeholder="i18n('PleaseSelectA') + i18n('Type')" :no-data-text="i18n('NoData')"
                           v-model="labelForm.type" @change="choiceLabelType">
                    <el-option v-for="item in labelList" :key="item.type" :label="item.type" :value="item.type"/>
                </el-select>
            </el-form-item>
            <el-form-item :label="i18n('Method')" prop="method" :label-width="formLabelWidth">
                <el-select :placeholder="i18n('PleaseSelectA') + i18n('Method')" :no-data-text="i18n('NoData')"
                           v-model="labelForm.method" @change="choiceMethod">
                    <el-option :label="i18n('Merge')" value="Merge"/>
                    <el-option :label="i18n('Random')" value="Random"/>
                    <el-option :label="i18n('Custom')" value="Custom"/>
                </el-select>
            </el-form-item>
            <el-form-item v-if="equals(labelForm.method, 'Custom')" :label="i18n('Expression')" prop="data"
                          :label-width="formLabelWidth">
                <div style="display: flex; gap:20px">
                    <el-input autocomplete="off" v-model="labelForm.data"
                              :placeholder="i18n('PleaseEnterAn') + i18n('Expression')"
                              style="width: 250px"/>
                    <el-button type="success" plain @click="testExpression(labelForm.data)">{{
                        i18n('Test')
                        }}
                    </el-button>
                </div>
            </el-form-item>
            <el-form-item v-else-if="!isBlank(labelForm.method)" :label="i18n('Element')" prop="data"
                          :label-width="formLabelWidth">
                <el-input autocomplete="off" v-model="labelForm.data"/>
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="dialogVisible = false">{{ i18n('Cancel') }}</el-button>
                <el-button type="primary" @click="save(formRef)">
                    {{ i18n('Confirm') }}
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>
<script setup>
import {ref, reactive, onMounted} from 'vue'
import {ElButton, ElInput, ElDialog, ElForm, ElFormItem, ElSelect, ElOption, ElNotification} from "element-plus";
import {equals, isBlank} from '@/utils/StrUtils';
import {Method} from "@/utils/Constants"
import * as LabelStorage from '@/popup/storage/LabelStorage'
import RandExp from "randexp";
import {isNull} from "@/utils/ObjUtils";
import {i18n} from "@/i18n";

const formRef = ref()
const formType = ref('create')
const formTitle = ref(i18n('Add') + i18n('EnBlank') + i18n('Config'))
const formIndex = ref(0)
const dialogVisible = ref(false)
const formLabelWidth = '120px'

const initData = {
    label: '',
    type: '',
    method: '',
    data: ''
}
const labelForm = ref({...initData})
const activeLabel = ref(null)

const choiceLabelType = (value) => {
    activeLabel.value = labelList.value.find(item => equals(item.type, value))
    choiceMethod(labelForm.value.method)
}

const choiceMethod = (value) => {
    if (activeLabel.value && activeLabel.value.config) {
        const activeMethod = activeLabel.value.config.find(item => equals(item.method, value))
        if (activeMethod && activeMethod.data) {
            labelForm.value.data = activeMethod.data
            return
        }
    }

    if (equals(value, Method.Merge)) {
        labelForm.value.data = []
    } else {
        labelForm.value.data = ''
    }
}

const checkExpression = (rule, value, callback) => {
    if (!equals(labelForm.value.method, 'regex')) {
        return callback()
    }

    if (isBlank(value)) {
        return callback(new Error(i18n('PleaseEnterAn') + i18n('Expression')))
    } else {
        callback()
    }
}
const rules = reactive({
    label: [
        {required: true, message: i18n('PleaseEnterA') + i18n('LabelName'), trigger: 'blur'},
    ],
    type: [
        {
            required: true,
            message: i18n('PleaseSelectA') + i18n('Type'),
            trigger: 'blur',
        },
    ],
    method: [
        {
            required: true,
            message: i18n('PleaseSelectA') + i18n('Method'),
            trigger: 'blur',
        },
    ],
    expression: [{validator: checkExpression, trigger: 'blur'}],
})

const emit = defineEmits(['saveConfig', 'editConfig'])

const save = (formValidate) => {
    formValidate.validate((valid) => {
        if (valid) {
            console.log('submit!')
            if (equals(formType.value, 'create')) {
                emit('saveConfig', labelForm.value)
            } else {
                emit('editConfig', labelForm.value, formIndex.value)
            }
            dialogVisible.value = false
        } else {
            console.error('error submit!')
        }
    })
}

const testExpression = (expression) => {
    if (isBlank(expression)) {
        ElNotification.warning({
            title: i18n('PleaseEnterAn') + i18n('Expression'),
        })
        return
    }

    const randExp = new RandExp(expression)
    let samples = ''
    for (let i = 0; i < 5; i++) {
        samples = randExp.gen() + ' ' + samples
    }
    ElNotification.info({
        title: i18n('TestResult'),
        message: samples,
    })
}

const labelList = ref([])
const init = async () => {
    activeLabel.value = null
    const labels = await LabelStorage.getItem()
    if (isNull(labels)) {
        labelList.value = []
    } else {
        labelList.value = labels
    }
}
onMounted(async () => {
    await init()
})

const open = async (type, config, index) => {
    formType.value = type

    if (equals(formType.value, 'create')) {
        formTitle.value = i18n('Add') + i18n('EnBlank') + i18n('Config')
        labelForm.value = {...initData}
        formIndex.value = 0
    } else {
        formTitle.value = i18n('Update') + i18n('EnBlank') + i18n('Config')
        labelForm.value = {...config}
        formIndex.value = index
    }
    dialogVisible.value = true
}
defineExpose({open})
</script>

<style lang="scss" scoped>
// 修改提示框的颜色
:deep(.el-popper) {
  background-color: white !important;
  border-color: blue !important;
  color: black !important;
}

.el-popper {
  background-color: white !important;
  border-color: blue !important;
  color: black !important;
}

.el-popper__arrow::before {
  background-color: $color-1 !important;
  border-color: $color-1 !important;
}
</style>