<template>
  <div class="strategy">
    <div class="small-show">
      <el-card shadow="never" class="table-search">
        <el-button @click="openForm('create')" :icon="CirclePlus">
          <span>
            Click Me To Create New One!
          </span>
        </el-button>
      </el-card>

      <el-card shadow="never">
        <el-table :data="tableData" header-align="center" align="center" stripe>
          <el-table-column min-width="140" prop="type" label="Type" header-align="center" align="center"/>
          <el-table-column min-width="180" prop="desc" label="Description" header-align="center" align="center"/>
          <el-table-column width="120" label="Operations" header-align="center" align="center">
            <template #default="scope">
              <el-tooltip content="Edit" placement="top-end">
                <el-button size="small" circle :icon="Edit" @click="openForm('update', scope.row, scope.$index)"/>
              </el-tooltip>
              <el-tooltip effect="dark" content="Delete" placement="top-end">
                <el-button size="small" circle type="danger" :icon="Delete"
                           @click="handleDelete(scope.$index, scope.row)"/>
              </el-tooltip>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>

    <div class="large-show">
      <el-card shadow="never" class="table-search">
        <el-input v-model="input2" style="width: 240px" placeholder="Please Input" :suffix-icon="Search"/>
        <el-button color="#c2edce" @click="openForm('create')" :icon="CirclePlus">
          <span>
            Create
          </span>
        </el-button>
      </el-card>

      <el-card shadow="never">
        <el-table :data="tableData" stripe>
          <el-table-column min-width="200" max-width="300" prop="type" label="Type" header-align="center"
                           align="center"/>
          <el-table-column min-width="380" prop="desc" header-align="center" align="center" label="Description"/>
          <el-table-column width="220" label="Operations" header-align="center" align="center">
            <template #default="scope">
              <el-button :icon="Edit" size="small" round @click="openForm('update', scope.row, scope.$index)">
                Edit
              </el-button>
              <el-button :icon="Delete" size="small" round type="danger" @click="handleDelete(scope.$index, scope.row)">
                Delete
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>
  </div>

  <label-drawer ref="drawerRef" @createType="createType" @updateType="updateType"></label-drawer>
</template>

<script setup>
import {equalsIgnoreCase} from '@/utils/StrUtils'
import LabelDrawer from './LabelDrawer.vue'
import {
  Edit,
  Delete,
  Search,
  CirclePlus
} from '@element-plus/icons-vue'
import {ElCard, ElTable, ElTableColumn, ElSwitch, ElButton, ElTooltip, ElInput} from 'element-plus'
import {ref} from 'vue'

const drawerRef = ref(null)
const tableData = ref([])

const labelList = 'labels'
/*localStorage.setItem(labelName, JSON.stringify([
  {
    type: 'name',
    desc: '姓名',
    config: [
      {
        method: 'Random',
        data: '17326089964'
      },
      {
        method: 'Merge',
        data: [{
          value: '17326089964,18137384802'
        }]
      },
      {
        method: 'Custom',
        data: ['\\d{6}']
      }
    ]
  },
  {
    type: 'phone',
    desc: '手机号',
    method: 'random',
    element: ['17326089964', '18137384802'],
    expression: '',
  },
  {
    type: 'password',
    desc: '手机号',
    method: 'regex',
    element: [],
    expression: '\\d{6}',
  }
]))*/
tableData.value = JSON.parse(localStorage.getItem(labelList)) || []

/**
 * @description: 打开表单
 * @param {type} 操作类型
 * @author: liuyuan
 * @date: 2025-03-10 21:27:04
 */
const openForm = (type, strategy, index) => {
  if (equalsIgnoreCase(type, 'create')) {
    drawerRef.value.open(type)
  } else {
    drawerRef.value.open(type, strategy, index)
  }
}

const handleDelete = (index) => {
  tableData.value.splice(index, 1)
  localStorage.setItem(labelList, JSON.stringify(tableData.value))
}

const createType = (type) => {
  tableData.value.push(type)
  localStorage.setItem(labelList, JSON.stringify(tableData.value))
}

const updateType = (type, index) => {
  tableData.value[index] = type
  localStorage.setItem(labelList, JSON.stringify(tableData.value))
}

</script>

<style lang="scss" scoped>
.strategy {
  width: 100%;
  height: 100%;
  padding: 5px;
  box-sizing: border-box;
  background-color: $color-5;

  .el-card {
    width: 100% !important;

    &.table-search {
      margin-bottom: 5px;

      .el-button {
        color: $color-1;
        background-color: $color-4;
        border-color: $color-4;

        &:hover {
          background-color: $color-4-hover;
          // border-color: $color-4-hover;
          transition: background-color 0.2s ease-in;
          // transition: border-color 0.2s ease-in;
        }

      }

      :deep(.el-card__body) {
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }

    .el-table {
      width: 100% !important;
    }
  }

  .large-show {
    .table-search:deep(.el-card__body) {
      display: flex;
      justify-content: end;
      gap: 20px;
      align-items: center;
    }
  }


  .large-show {
    height: 100%;
    display: block !important;
  }

  .small-show {
    height: 100%;
    display: none !important;
  }

  @media (max-width: 560px) {
    .large-show {
      display: none !important;
    }

    .small-show {
      display: block !important;
    }
  }
}
</style>