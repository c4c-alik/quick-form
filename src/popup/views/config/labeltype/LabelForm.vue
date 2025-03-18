<template>
    <el-dialog v-model="dialogVisible" :title="formTitle" width="500">
        <el-form :model="labelData" label-suffix=":" :rules="rules" ref="formRef">
            <el-form-item label="method" prop="method" :label-width="formLabelWidth">
                <el-select autocomplete="off" v-model="labelData.method" placeholder="Please select a build method">
                    <el-option v-for="item in Object.values(Method)" :key="item" :label="item" :value="item" />
                </el-select>
            </el-form-item>

            <!-- 随机生成 -->
            <el-form-item v-if="labelData.method === Method.Random" label="Elements" label-width="120">
                <template #label>
                    <span class="text-700">Elements</span>
                </template>
                <el-input autocomplete="off" type="textarea" v-model="labelData.elements"
                    placeholder="Multiple elements should be separated by commas in English." />
            </el-form-item>

            <!-- 合并生成 -->
            <el-form-item v-else-if="labelData.method === Method.Merge" label="Elements" label-width="120">
                <template #label>
                    <span class="text-700">Elements</span>
                </template>
                <template #default>
                    <el-table :data="labelData.elements" min-height="300">
                        <el-table-column prop="label" label="Label" min-width="120" max-width="300" />
                        <el-table-column fixed="right" label="Operations" width="120">
                            <template #default="scope">
                                <el-button link type="primary" size="small" @click.prevent="updateRow(scope.$index)">
                                    Edit
                                </el-button>
                                <el-button link type="primary" size="small" @click.prevent="deleteRow(scope.$index)">
                                    Remove
                                </el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                    <el-button class="mt-4" style="width: 100%" @click="createConfig">
                        Add Config
                    </el-button>
                </template>
            </el-form-item>

            <!-- 自定义生成 -->
            <el-form-item v-else-if="labelData.method === Method.Custom" label="Expression" label-width="120">
                <template #label>
                    <span class="text-700">Expression</span>
                </template>
                <el-input autocomplete="off" v-model="labelData.elements" placeholder="Please enter an expression." />
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="dialogVisible = false">Cancel</el-button>
                <el-button type="primary" @click="save(formRef)">
                    Confirm
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { ElButton, ElInput, ElDialog, ElForm, ElFormItem, ElSelect, ElOption } from "element-plus";
import { equals, isBlank } from '@/utils/StrUtils';
import { Method } from "@/utils/Constants"

const formRef = ref()
const formType = ref('create')
const formTitle = ref('Add Config')
const formIndex = ref(0)
const dialogVisible = ref(false)
const formLabelWidth = '120px'

const initData = {
    method: '',
    element: '',
    expression: ''
}
const labelData = ref({ ...initData })

const checkExpression = (rule, value, callback) => {
    if (!equals(labelData.value.method, 'regex')) {
        return callback()
    }

    if (isBlank(value)) {
        return callback(new Error('Please input the expression'))
    } else {
        callback()
    }
}
const rules = reactive({
    label: [
        { required: true, message: 'Please input Label name', trigger: 'blur' },
    ],
    type: [
        {
            required: true,
            message: 'Please select Type',
            trigger: 'blur',
        },
    ],
    method: [
        {
            required: true,
            message: 'Please select fill method',
            trigger: 'blur',
        },
    ],
    expression: [{ validator: checkExpression, trigger: 'blur' }],
})

const emit = defineEmits(['saveConfig', 'editConfig'])

const save = (formValidate) => {
    formValidate.validate((valid) => {
        if (valid) {
            console.log('submit!')
            if (equals(formType.value, 'create')) {
                emit('saveConfig', labelData.value)
            } else {
                emit('editConfig', labelData.value, formIndex.value)
            }
            dialogVisible.value = false
        } else {
            console.log('error submit!')
        }
    })
}

const open = async (type, config, index) => {
    formType.value = type

    if (equals(formType.value, 'create')) {
        formTitle.value = 'Add Config'
        labelData.value = { ...initData }
        formIndex.value = 0
    } else {
        formTitle.value = 'Update Config'
        labelData.value = { ...config }
        formIndex.value = index
    }
    dialogVisible.value = true
}
defineExpose({ open })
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