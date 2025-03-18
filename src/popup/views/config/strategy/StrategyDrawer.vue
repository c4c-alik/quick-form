<template>
  <el-drawer v-model="dialogVisible" direction="rtl">
    <template #header>
      <h4>{{ formTitle }}</h4>
    </template>
    <template #default>
      <el-form v-model="strategyData" width="500" labelPosition="top" :rules="rules" ref="strategyFormRef">
        <el-form-item label-width="120">
          <template #label>
            <span class="text-700">Name</span>
          </template>
          <el-input autocomplete="off" v-model="strategyData.name" placeholder="Please input a strategy name"/>
        </el-form-item>
        <el-form-item label-width="120">
          <template #label>
            <span class="text-700">Description</span>
          </template>
          <el-input autocomplete="off" type="textarea" v-model="strategyData.desc" placeholder="Please input"/>
        </el-form-item>
        <el-form-item label="Config" label-width="120">
          <template #label>
            <span class="text-700">Config</span>
          </template>
          <template #default>
            <el-table :data="strategyData.config" min-height="300">
              <el-table-column prop="label" label="Label" min-width="120" max-width="300"/>
              <el-table-column prop="type" label="Type" width="120"/>
              <el-table-column prop="method" label="Method" width="120"/>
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
      </el-form>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="cancel">cancel</el-button>
        <el-button type="primary" @click="submit(strategyFormRef)">confirm</el-button>
      </div>
    </template>
  </el-drawer>

  <strategy-form ref="formRef" @saveConfig="newConfig" @editConfig="editConfig"></strategy-form>
</template>
<script setup>
import {
  ElButton,
  ElDrawer,
  ElMessage,
  ElMessageBox,
  ElTable,
  ElTableColumn,
  ElForm,
  ElFormItem,
  ElInput
} from "element-plus";
import {reactive, ref} from "vue";
import StrategyForm from './StrategyForm.vue'
import { equals } from "@/utils/StrUtils";
import { isEmpty } from "@/utils/CollUtils";

const strategyFormRef = ref(null)
const formType = ref('create')
const formTitle = ref('Add Strategy')
const formIndex = ref(0)
const formRef = ref(null)
const dialogVisible = ref(false)
const initData = {
  name: '',
  desc: '',
  config: []
}
const strategyData = ref({
  name: '',
  desc: '',
  config: [
    {
      label: 'Name',
      type: 'name',
      method: 'merge',
      element: [['刘', '郭', '谷'], ['源', '姗', '丽'], ['姗', '丹']],
      expression: '',
    },
    {
      label: 'Phone',
      type: 'phone',
      method: 'random',
      element: ['17326089964', '18137384802'],
      expression: '',
    },
    {
      label: 'Password',
      type: 'password',
      method: 'regex',
      element: [],
      expression: '\\d{6}',
    }
  ]
})

// 策略操作 ------\/
const rules = reactive({
  name: [
    {required: true, message: 'Please input Strategy name', trigger: 'blur'},
  ],
})
const emit = defineEmits(['createStrategy', 'updateStrategy'])
const submit = (formValidate) => {
  console.log(formValidate)
  formValidate.validate((valid) => {
    if (valid) {
      console.log(valid)
      if (equals(formType.value, 'create')) {
        emit('createStrategy', strategyData.value)
      } else {
        emit('updateStrategy', strategyData.value, formIndex.value)
      }

      dialogVisible.value = false
      ElMessage({
        message: 'Create Success',
        type: 'success',
        duration: '1500',
        offset: 80,
      })
    } else {
      console.log('error submit!')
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
    formTitle.value = 'Add Strategy'
    strategyData.value = {...initData}
    formIndex.value = index
  } else {
    formTitle.value = 'Update Strategy'
    isEmpty(strategy.config) && (strategy.config = [])
    strategyData.value = { ...strategy, config: [...strategy.config] }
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