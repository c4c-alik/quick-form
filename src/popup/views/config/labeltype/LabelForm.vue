<template>
    <el-dialog v-model="dialogVisible" :title="formTitle" width="500">
        <el-form :model="methodData" label-suffix=":" :rules="rules" ref="formRef" labelPosition="top">

            <el-form-item :label="i18n('Method')" prop="method" :label-width="formLabelWidth">
                <el-select autocomplete="off" :no-data-text="i18n('NoData')" v-model="methodData.method"
                           :placeholder="i18n('PleaseSelectA') + i18n('Method')"
                           @change="handleChange">
                    <el-tooltip v-for="item in methodOptions" :key="item.value" :disabled="item.enable"
                                :content="item.value + ' exists'" placement="right-start" effect="light">
                        <el-option :key="item.value" :label="i18n(item.value)" :value="item.value"
                                   :disabled="!item.enable"/>
                    </el-tooltip>
                </el-select>
            </el-form-item>

            <!-- 随机生成 -->
            <el-form-item v-if="methodData.method === Method.Random" :label="i18n('Elements')" label-width="120">
                <template #label>
                    <span class="text-700">{{ i18n('Elements') }}</span>
                </template>
                <el-input autocomplete="off" v-model="methodData.data"
                          :placeholder="i18n('MultipleElementsAreSeparatedByEnglishCommas')"/>
            </el-form-item>

            <!-- 合并生成 -->
            <el-form-item v-else-if="methodData.method === Method.Merge" :label="i18n('Elements')" label-width="120">
                <template #label>
                    <span class="text-700">{{ i18n('Elements') }}</span>
                </template>
                <template #default>
                    <el-table :data="methodData.data" :empty-text="i18n('NoData')" min-height="300">
                        <el-table-column type="index" :label="i18n('Serial')" width="70" align="center"/>
                        <el-table-column prop="value" :label="i18n('Element')" min-width="120" align="center">
                            <template #default="scope">
                                <el-input autocomplete="off" v-model="scope.row.value"
                                          :placeholder="i18n('PleaseEnterAn') + i18n('Element')"/>
                            </template>
                        </el-table-column>
                        <el-table-column fixed="right" :label="i18n('Operation')" width="120" align="center">
                            <template #default="scope">
                                <el-popconfirm
                                        :icon="InfoFilled"
                                        icon-color="#388087"
                                        :title="i18n('AreYouSureToDeleteThis')"
                                        @confirm="delElement(scope.$index)"
                                >
                                    <template #reference>
                                        <el-button text bg type="danger" size="small">
                                            {{ i18n('Delete') }}
                                        </el-button>
                                    </template>
                                    <template #actions="{ confirm, cancel }">
                                        <el-button size="small" @click="cancel">{{ i18n('No') }}</el-button>
                                        <el-button
                                                size="small"

                                                color="#388087"
                                                @click="confirm"
                                        >
                                            {{ i18n('Yes') }}
                                        </el-button>
                                    </template>
                                </el-popconfirm>
                            </template>
                        </el-table-column>
                    </el-table>
                    <el-button class="mt-4" style="width: 100%" @click="addElement">
                        {{ i18n('Add') + i18n('EnBlank') + i18n('Config') }}
                    </el-button>
                </template>
            </el-form-item>

            <!-- 自定义生成 -->
            <el-form-item v-else-if="methodData.method === Method.Custom" :label="i18n('Expression')" label-width="120">
                <template #label>
                    <span class="text-700">{{ i18n('Expression') }}</span>
                </template>
                <div style="display: flex; gap:20px">
                    <el-input autocomplete="off" v-model="methodData.data"
                              :placeholder="i18n('PleaseEnterAn') + i18n('Expression')"
                              style="width: 380px"/>
                    <el-button type="success" plain @click="testExpression(methodData.data)">{{
                        i18n('Test')
                        }}
                    </el-button>
                </div>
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
<script lang="ts" setup>
import {ref, reactive} from 'vue'
import {
    ElButton,
    ElInput,
    ElDialog,
    ElForm,
    ElFormItem,
    ElTable,
    ElTableColumn,
    ElSelect,
    ElOption,
    ElTooltip,
    ElNotification
} from "element-plus";
import {InfoFilled} from '@element-plus/icons-vue'
import {equals, isBlank} from '@/utils/StrUtils.ts';
import {Method} from "@/utils/Constants.ts"
import RandExp from "randexp";
import {i18n} from '@/i18n/index.ts'

const formRef = ref()

const formType = ref('create')
const formTitle = ref(i18n('Add') + i18n('EnBlank') + i18n('Config'))
const formIndex = ref(0)
const dialogVisible = ref(false)
const formLabelWidth = '120px'

const initData = {
    method: '',
    data: '',
}
const methodData = ref({...initData})
const methodOptions = [
    {
        enable: true,
        value: Method.Random
    },
    {
        enable: true,
        value: Method.Merge
    },
    {
        enable: true,
        value: Method.Custom
    }
]

const checkExpression = (rule, value, callback) => {
    if (!equals(methodData.value.method, 'regex')) {
        return callback()
    }

    if (isBlank(value)) {
        return callback(new Error(i18n('PleaseEnterAn') + i18n('Expression')))
    } else {
        callback()
    }
}
const rules = reactive({
    method: [
        {
            required: true,
            message: i18n('PleaseSelectA') + i18n('Method'),
            trigger: 'blur',
        },
    ],
    expression: [{validator: checkExpression, trigger: 'blur'}],
})

const emit = defineEmits(['createMethod', 'updateMethod'])

const save = (formValidate) => {
    formValidate.validate((valid) => {
        if (valid) {
            if (equals(formType.value, 'create')) {
                emit('createMethod', methodData.value)
            } else {
                emit('updateMethod', methodData.value, formIndex.value)
            }
            dialogVisible.value = false
        } else {
            console.error('error submit!')
        }
    })
}

const handleChange = (value) => {
    if (equals(value, Method.Merge)) {
        methodData.value.data = []
    } else {
        methodData.value.data = ''
    }
}

const addElement = () => {
    methodData.value.data.push({serial: '', value: ''})
}

const delElement = (index) => {
    methodData.value.data.splice(index, 1)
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

const open = async (_type, _existMethods, _config, _index) => {
    formType.value = _type
    methodOptions.forEach(item => {
        item.enable = !_existMethods.includes(item.value)
    })

    if (equals(formType.value, 'create')) {
        formTitle.value = i18n('Add') + i18n('EnBlank') + i18n('Config')
        methodData.value = {...initData}
        formIndex.value = 0
    } else {
        formTitle.value = i18n('Update') + i18n('EnBlank') + i18n('Config')
        methodData.value = {..._config}
        formIndex.value = _index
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
