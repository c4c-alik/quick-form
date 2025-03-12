<template>
  <el-drawer v-model="dialogVisible" direction="rtl">
    <template #header>
      <h4>Add Strategy</h4>
    </template>
    <template #default>
      <el-table :data="tableData" min-height="300">
        <el-table-column prop="label" label="Label" width="120" />
        <el-table-column prop="type" label="Type" width="120" />
        <el-table-column prop="method" label="Method" width="120" />
        <el-table-column fixed="right" label="Operations" min-width="120">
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
    <template #footer>
      <div style="flex: auto">
        <el-button @click="cancel">cancel</el-button>
        <el-button type="primary" @click="submit">confirm</el-button>
      </div>
    </template>
  </el-drawer>

  <strategy-form ref="formRef" @saveConfig="newConfig" @editConfig="editConfig"></strategy-form>
</template>
<script setup>
import { ElButton, ElDrawer, ElMessage, ElMessageBox, ElTable, ElTableColumn } from "element-plus";
import { ref } from "vue";
import StrategyForm from './StrategyForm.vue'

const formRef = ref(null)
const dialogVisible = ref(false)
const tableData = ref([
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
])

const deleteRow = (index) => {
  tableData.value.splice(index, 1)
}

const createConfig = () => {
  formRef.value.open('create')
}

const updateRow = (index) => {
  formRef.value.open('update', tableData.value[index], index)
}

const newConfig = (config) => {
  tableData.value.push(config)
}

const editConfig = (config, index) => {
  console.log(config, index)
  tableData.value[index] = config
}

const submit = () => {

  // 关闭表单
  dialogVisible.value = false
  ElMessage({
    message: 'Create Success',
    type: 'success',
    duration: '1500',
    offset: 80,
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

const open = async () => {
  dialogVisible.value = true
}

defineExpose({ open })
</script>

<style lang="scss" scoped>
.el-table {
  overflow-y: scroll;
  max-height: 90%;
}
</style>