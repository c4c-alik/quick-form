<template>
  <el-drawer v-model="dialogVisible" direction="rtl">
    <template #header>
      <h4>{{ formTitle }}</h4>
    </template>
    <template #default>
      <el-form ref="labelFormRef" :model="typeData" width="500" labelPosition="top" :rules="rules">
        <el-form-item label-width="120">
          <template #label>
            <span class="text-700">Description</span>
          </template>
          <el-input autocomplete="off" type="textarea" v-model="typeData.desc" placeholder="Please input" />
        </el-form-item>
        <el-form-item label="Type" label-width="120">
          <template #label>
            <span class="text-700">Type</span>
          </template>
          <el-input autocomplete="off" v-model="typeData.type" placeholder="Please input a strategy name" />
        </el-form-item>
        <el-form-item label="Methods" label-width="120">
          <template #label>
            <span class="text-700">Methods</span>
          </template>
          <template #default>
            <el-table :data="typeData.config" min-height="300">
              <el-table-column v-model="typeData.config.method" prop="method" label="Method" min-width="120"
                align="center" />
              <el-table-column fixed="right" label="Operations" width="150" align="center">
                <template #default="scope">
                  <el-button text bg type="primary" size="small" @click.prevent="updateRow(scope.$index)">
                    Edit
                  </el-button>
                  <el-button text bg type="danger" size="small" @click.prevent="deleteRow(scope.$index)">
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
        <el-button type="primary" @click="submit(labelFormRef)">confirm</el-button>
      </div>
    </template>
  </el-drawer>

  <label-form ref="formRef" @createMethod="createMethod" @updateMethod="updateMethod"></label-form>
</template>
<script setup>
import {
  ElButton,
  ElDrawer,
  ElMessage,
  ElMessageBox,
  ElForm,
  ElFormItem,
  ElTableColumn,
  ElTable,
  ElInput
} from "element-plus";
import { reactive, ref } from "vue";
import { equals } from "@/utils/StrUtils";
import { isEmpty } from "@/utils/CollUtils";
import LabelForm from './LabelForm.vue'

const formRef = ref()
const labelFormRef = ref()
const formType = ref('create')
const formTitle = ref('Add Label Type')
const formIndex = ref(0)
const dialogVisible = ref(false)
const initData = {
  type: '',
  desc: '',
  config: []
}
const typeData = ref(initData)

// 策略操作 ------\/
const rules = reactive({
  name: [
    { required: true, message: 'Please input Strategy name', trigger: 'blur' },
  ],
})
const emit = defineEmits(['createType', 'updateType'])
const submit = (formValidate) => {
  console.log(formValidate)
  formValidate.validate((valid) => {
    if (valid) {
      if (equals(formType.value, 'create')) {
        emit('createType', typeData.value)
      } else {
        emit('updateType', typeData.value, formIndex.value)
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
  console.log(typeData.value.config)
}

const updateMethod = (config, index) => {
  typeData.value.config[index] = config
}
// 配置操作 ------/\

const open = async (type, strategy, index) => {
  formType.value = type
  console.log(type)
  if (equals(type, 'create')) {
    formTitle.value = 'Add Label Type'
    // typeData.value = { ...initData }
    console.log(typeData.value)
    formIndex.value = index
  } else {
    formTitle.value = 'Update Label Type'
    isEmpty(strategy.config) && (strategy.config = [])
    typeData.value = { ...strategy, config: [...strategy.config] }
    formIndex.value = index
  }
  dialogVisible.value = true
}

defineExpose({ open })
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