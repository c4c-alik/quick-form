<template>
  <el-drawer v-model="dialogVisible" direction="rtl">
    <template #header>
      <h4>{{ formTitle }}</h4>
    </template>
    <template #default>
      <el-form ref="labelFormRef" :model="labelData" width="500" labelPosition="top" :rules="rules">
        <el-form-item label-width="120">
          <template #label>
            <span class="text-700">Name</span>
          </template>
          <el-input autocomplete="off" v-model="labelData.name" placeholder="Please input a strategy name" />
        </el-form-item>
        <el-form-item label-width="120">
          <template #label>
            <span class="text-700">Description</span>
          </template>
          <el-input autocomplete="off" type="textarea" v-model="labelData.desc" placeholder="Please input" />
        </el-form-item>
        <el-form-item label="Type" label-width="120">
          <template #label>
            <span class="text-700">Type</span>
          </template>
          <el-input autocomplete="off" v-model="labelData.type" placeholder="Please input a strategy name" />
        </el-form-item>
        <el-form-item label="Methods" label-width="120">
          <template #label>
            <span class="text-700">Methods</span>
          </template>
          <template #default>
            <el-table :data="labelData.config" min-height="300">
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
        <el-button type="primary" @click="submit(labelFormRef)">confirm</el-button>
      </div>
    </template>
  </el-drawer>

  <label-form ref="formRef" @saveConfig="newConfig" @editConfig="editConfig"></label-form>
</template>
<script setup>
import {
  ElButton,
  ElDialog,
  ElDrawer,
  ElMessage,
  ElMessageBox,
  ElSelect,
  ElOption,
  ElForm,
  ElFormItem,
  ElTable,
  ELTableColumn,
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
  name: '',
  desc: '',
  type: '',
  config: []
}
const labelData = ref(initData)

// 策略操作 ------\/
const rules = reactive({
  name: [
    { required: true, message: 'Please input Strategy name', trigger: 'blur' },
  ],
})
const emit = defineEmits(['createStrategy', 'updateStrategy'])
const submit = (formValidate) => {
  console.log(formValidate)
  formValidate.validate((valid) => {
    console.log(valid)
    if (valid) {
      if (equals(formType.value, 'create')) {
        emit('createStrategy', labelData.value)
      } else {
        emit('updateStrategy', labelData.value, formIndex.value)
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
  labelData.value.config.splice(index, 1)
}

const createConfig = () => {
  formRef.value.open('create')
}

const updateRow = (index) => {
  formRef.value.open('update', labelData.value.config[index], index)
}

const newConfig = (config) => {
  labelData.value.config.push(config)
  console.log(labelData.value.config)
}

const editConfig = (config, index) => {
  labelData.value.config[index] = config
}
// 配置操作 ------/\

const open = async (type, strategy, index) => {
  formType.value = type
  console.log(type)
  if (equals(type, 'create')) {
    formTitle.value = 'Add Label Type'
    labelData.value = { ...initData}
    formIndex.value = index
  } else {
    formTitle.value = 'Update Label Type'
    isEmpty(strategy.config) && (strategy.config = [])
    labelData.value = { ...strategy, config: [...strategy.config] }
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