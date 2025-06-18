<template>
    <el-drawer v-model="dialogVisible">
        <template #header>
            <h4>{{ formTitle }}</h4>
        </template>
        <template #default>
            <el-form ref="strategyFormRef" :model="strategyData" width="500" labelPosition="top" :rules="rules">
                <el-form-item label-width="120">
                    <template #label>
                        <span class="text-700">{{ i18n('Name') }}</span>
                    </template>
                    <el-input autocomplete="off" v-model="strategyData.name"
                              :placeholder="i18n('PleaseEnterAn') + i18n('StrategyName')"/>
                </el-form-item>
                <el-form-item label-width="120">
                    <template #label>
                        <span class="text-700">{{ i18n('Description') }}</span>
                    </template>
                    <el-input autocomplete="off" v-model="strategyData.desc"
                              type="textarea"
                              :placeholder="i18n('PleaseEnterA') + i18n('Description')"/>
                </el-form-item>
                <el-form-item :label="i18n('Label')" label-width="120">
                    <template #label>
                        <span class="text-700">{{ i18n('Label') }}</span>
                    </template>
                    <template #default>
                        <el-table :data="strategyData.config" :empty-text="i18n('NoData')" min-height="300"
                                  min-width="520">
                            <el-table-column prop="label" :label="i18n('Label')" min-width="160"
                                             :formatter="dateFormatter"/>
                            <el-table-column prop="type" :label="i18n('Type')" width="120" :formatter="dateFormatter"/>
                            <el-table-column prop="method" :label="i18n('Method')" width="120">
                                <template #default="scope">
                                    {{ i18n(scope.row.method) }}
                                </template>
                            </el-table-column>
                            <el-table-column fixed="right" :label="i18n('Operation')" width="120">
                                <template #default="scope">
                                    <el-button link type="primary" size="small"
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
                                            <el-button link type="primary" size="small">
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
                        <el-button class="mt-4" style="width: 100%" @click="createConfig">
                            {{ i18n('Add') + i18n('EnBlank') + i18n('Label') }}
                        </el-button>
                    </template>
                </el-form-item>
            </el-form>
        </template>
        <template #footer>
            <div style="flex: auto">
                <el-button @click="cancel">{{ i18n('Cancel') }}</el-button>
                <el-button type="primary" @click="submit(strategyFormRef)">{{ i18n('Confirm') }}</el-button>
            </div>
        </template>
    </el-drawer>

    <strategy-form ref="formRef" @saveConfig="newConfig" @editConfig="editConfig"></strategy-form>
</template>
<script lang="ts" setup>
import {
    ElButton,
    ElDrawer,
    ElMessage,
    ElMessageBox,
    ElTable,
    ElTableColumn,
    ElForm,
    ElFormItem,
    ElInput, ElPopconfirm
} from "element-plus";
import {reactive, ref} from "vue";
import StrategyForm from './StrategyForm.vue'
import {equals} from "@/utils/StrUtils.ts";
import {isEmpty} from "@/utils/CollUtils.ts";
import {i18n} from "@/i18n/index.ts";
import {InfoFilled} from "@element-plus/icons-vue";
import {dateFormatter} from "@/utils/BeautifulUtils.ts";

const strategyFormRef = ref()

const formType = ref('create')
const formTitle = ref(i18n('Add') + i18n('EnBlank') + i18n('Strategy'))
const formIndex = ref(0)
const formRef = ref(null)
const dialogVisible = ref(false)
const strategyData = ref({
    name: '',
    desc: '',
    config: []
})

// 策略操作 ------\/
const rules = reactive({
    name: [
        {required: true, message: i18n('PleaseEnterAn') + i18n('StrategyName'), trigger: 'blur'},
    ],
})
const emit = defineEmits(['createStrategy', 'updateStrategy'])
const submit = (formValidate) => {
    formValidate.validate((valid) => {
        if (valid) {
            if (equals(formType.value, 'create')) {
                emit('createStrategy', strategyData.value)
            } else {
                emit('updateStrategy', strategyData.value, formIndex.value)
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
    strategyData.value.config.splice(index, 1)
}

const createConfig = () => {
    formRef.value.open('create')
}

const updateRow = (index) => {
    formRef.value.open('update', strategyData.value.config[index], index)
}

const newConfig = (config) => {
    strategyData.value.config.push(config)
}

const editConfig = (config, index) => {
    strategyData.value.config[index] = config
}
// 配置操作 ------/\

const open = async (type, strategy, index) => {
    formType.value = type
    if (equals(type, 'create')) {
        formTitle.value = i18n('Add') + i18n('EnBlank') + i18n('Strategy')
        strategyData.value = {
            name: '',
            desc: '',
            config: []
        }
        formIndex.value = index
    } else {
        formTitle.value = i18n('Update') + i18n('EnBlank') + i18n('Strategy')
        isEmpty(strategy.config) && (strategy.config = [])
        strategyData.value = {...strategy, config: [...strategy.config]}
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
