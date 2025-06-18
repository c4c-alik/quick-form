<template>
    <el-drawer v-model="dialogVisible" direction="rtl">
        <template #header>
            <h4>{{ formTitle }}</h4>
        </template>
        <template #default>
            <el-form ref="labelFormRef" :model="typeData" width="500" labelPosition="top" :rules="rules">
                <el-form-item :label="i18n('Type')" label-width="120">
                    <template #label>
                        <span class="text-700">{{ i18n('Type') }}</span>
                    </template>
                    <el-input autocomplete="off" v-model="typeData.type"
                              :placeholder="i18n('PleaseEnterAn') + i18n('StrategyName')"/>
                </el-form-item>
                <el-form-item :label="i18n('Description')" label-width="120">
                    <template #label>
                        <span class="text-700">{{ i18n('Description') }}</span>
                    </template>
                    <el-input autocomplete="off" v-model="typeData.desc"
                              type="textarea"
                              :placeholder="i18n('PleaseEnterA') + i18n('Description')"/>
                </el-form-item>

                <el-form-item :label="i18n('Method')" label-width="120">
                    <template #label>
                        <span class="text-700">{{ i18n('Method') }}</span>
                    </template>
                    <template #default>
                        <el-table :data="typeData.config" :empty-text="i18n('NoData')" min-height="300">
                            <el-table-column v-model="typeData.config.method" prop="method" :label="i18n('Method')"
                                             min-width="120"
                                             :formatter="dateFormatter"
                                             align="center">
                                <template #default="scope">
                                    {{ i18n(scope.row.method) }}
                                </template>
                            </el-table-column>
                            <el-table-column fixed="right" :label="i18n('Operation')" width="150" align="center">
                                <template #default="scope">
                                    <el-button text bg type="primary" size="small"
                                               @click.prevent="updateRow(scope.$index)">
                                        {{ i18n('Edit') }}
                                    </el-button>
                                    <el-popconfirm
                                            :icon="InfoFilled"
                                            icon-color="#388087"
                                            :title="i18n('AreYouSureToDeleteThis')"
                                            @confirm="deleteRow(scope.$index)"
                                    >
                                        <template #reference>
                                            <el-button text bg type="danger" size="small">
                                                {{ i18n('Remove') }}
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
                        <el-button class="mt-4" style="width: 100%" @click="createConfig">
                            {{ i18n('Add') + i18n('EnBlank') + i18n('Method') }}
                        </el-button>
                    </template>
                </el-form-item>
            </el-form>
        </template>
        <template #footer>
            <div style="flex: auto">
                <el-button @click="cancel">{{ i18n('Cancel') }}</el-button>
                <el-button type="primary" @click="submit(labelFormRef)">{{ i18n('Confirm') }}</el-button>
            </div>
        </template>
    </el-drawer>

    <label-form ref="formRef" @createMethod="createMethod" @updateMethod="updateMethod"></label-form>
</template>
<script lang="ts" setup>
import {
    ElButton,
    ElDrawer,
    ElMessage,
    ElMessageBox,
    ElForm,
    ElFormItem,
    ElTableColumn,
    ElTable,
    ElInput,
    ElPopconfirm
} from "element-plus";
import {InfoFilled} from '@element-plus/icons-vue'
import {reactive, ref} from "vue";
import {equals} from "@/utils/StrUtils.ts";
import {isEmpty} from "@/utils/CollUtils.ts";
import LabelForm from './LabelForm.vue'
import {i18n} from "@/i18n/index.ts";
import {dateFormatter} from "@/utils/BeautifulUtils.ts";

const formRef = ref()
const labelFormRef = ref()

const formType = ref('create')
const formTitle = ref(i18n('Add') + i18n('EnBlank') + i18n('LabelType'))
const formIndex = ref(0)
const dialogVisible = ref(false)
const typeData = ref({
    type: '',
    desc: '',
    config: []
})

// 策略操作 ------\/
const rules = reactive({
    name: [
        {required: true, message: i18n('PleaseEnterA') + i18n('LabelName'), trigger: 'blur'},
    ],
})
const emit = defineEmits(['createType', 'updateType'])
const submit = (formValidate) => {
    formValidate.validate((valid) => {
        if (valid) {
            if (equals(formType.value, 'create')) {
                emit('createType', typeData.value)
            } else {
                emit('updateType', typeData.value, formIndex.value)
            }

            dialogVisible.value = false
            ElMessage({
                message: (equals(formType.value, 'create') ? i18n('Create') : i18n('Update')) + i18n('EnBlank') + i18n('Success'),
                type: 'success',
                duration: '1500',
                offset: 80,
            })
        } else {
            console.error('error submit!')
        }
    })
}

const cancel = () => {
    ElMessageBox.confirm(`Are you sure you want to close this?`)
        .then(() => {
            dialogVisible.value = false
        })
        .catch(() => {
            // catch error
        })
}
// 策略操作 ------/\

// 配置操作 ------\/
const deleteRow = (index) => {
    typeData.value.config.splice(index, 1)
}

const createConfig = () => {
    let existMethods = []
    if (typeData.value.config.length > 0) {
        existMethods = typeData.value.config.map(item => item.method)
    }

    formRef.value.open('create', existMethods)
}

const updateRow = (index) => {
    let existMethods = []
    if (typeData.value.config.length > 0) {
        existMethods = typeData.value.config.map(item => item.method)
    }

    formRef.value.open('update', existMethods, typeData.value.config[index], index)
}

const createMethod = (config) => {
    typeData.value.config.push(config)
}

const updateMethod = (config, index) => {
    typeData.value.config[index] = config
}
// 配置操作 ------/\

const open = async (type, strategy, index) => {
    // console.log(type, strategy, index)
    // console.log(typeData.value)
    formType.value = type
    if (equals(type, 'create')) {
        formTitle.value = i18n('Add') + i18n('EnBlank') + i18n('LabelType')
        formIndex.value = index
        typeData.value = {
            type: '',
            desc: '',
            config: []
        }
    } else {
        formTitle.value = i18n('Update') + i18n('EnBlank') + i18n('LabelType')
        isEmpty(strategy.config) && (strategy.config = [])
        typeData.value = {...strategy, config: [...strategy.config]}
        formIndex.value = index
    }
    dialogVisible.value = true
}

defineExpose({open})
</script>

<style lang="scss" scoped>
.el-table {
  overflow-y: auto;
  max-height: 90%;
}

.text-700 {
  font-weight: 700;
}
</style>
