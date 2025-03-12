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
          <el-table-column min-width="180" prop="name" label="Name" header-align="center" align="center" />
          <el-table-column width="80" prop="enable" label="Enable" header-align="center" align="center">
            <template #default="scope">
              <el-switch v-model="scope.row.enable" active-color="#13ce66" size="small" />
            </template>
          </el-table-column>
          <el-table-column width="120" label="Operations" header-align="center" align="center">
            <template #default="scope">
              <el-tooltip content="Edit" placement="top-end">
                <el-button size="small" circle :icon="Edit" @click="openForm('update', scope.row, scope.$index)" />
              </el-tooltip>
              <el-tooltip effect="dark" content="Delete" placement="top-end">
                <el-button size="small" circle type="danger" :icon="Delete"
                  @click="handleDelete(scope.$index, scope.row)" />
              </el-tooltip>

            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>

    <div class="large-show">
      <el-card shadow="never" class="table-search">
        <el-input v-model="input2" style="width: 240px" placeholder="Please Input" :suffix-icon="Search" />
        <el-button color="#c2edce" @click="openForm('create')" :icon="CirclePlus">
          <span>
            Create
          </span>
        </el-button>
      </el-card>

      <el-card shadow="never">
        <el-table :data="tableData" stripe>
          <el-table-column min-width="200" max-width="300" prop="name" label="Name" header-align="center"
            align="center" />
          <el-table-column width="80" prop="enable" label="Enable" header-align="center" align="center">
            <template #default="scope">
              <el-switch v-model="scope.row.enable" active-color="#13ce66" size="small" />
            </template>
          </el-table-column>
          <el-table-column min-width="380" prop="desc" header-align="center" align="center" label="Description" />
          <el-table-column width="180" prop="createTime" header-align="center" align="center" label="CreateTime" />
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

  <strategy-drawer ref="drawerRef" @createStrategy="createStrategy" @updateStrategy="updateStrategy"></strategy-drawer>
</template>

<script setup>
import { equalsIgnoreCase } from '@/utils/StrUtils'
import StrategyDrawer from "./StrategyDrawer.vue";
import {
  Edit,
  Delete,
  Search,
  CirclePlus
} from '@element-plus/icons-vue'
import { ElCard, ElTable, ElTableColumn, ElSwitch, ElButton, ElTooltip, ElInput } from 'element-plus'
import { ref } from 'vue'

const drawerRef = ref(null)
const tableData = ref([])
tableData.value = [
  {
    name: 'General',
    desc: 'asdfasdfasdfasdfasdf',
    enable: true,
    createTime: '2019-11-01 10:00:00',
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
  },
  {
    name: 'PersonInfo',
    desc: 'PersonInfoPersonInfoPersonInfoPersonInfo',
    enable: true,
    createTime: '2019-11-01 10:00:00',
  },
  {
    name: 'Security',
    desc: 'SecuritySecuritySecuritySecurity',
    enable: true,
    createTime: '2019-11-01 10:00:00',
  },
]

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

const createStrategy = (strategy) => {
  console.log('createStrategy')
  strategy['enable'] = true
  strategy['createTime'] = new Date().toLocaleString()
  tableData.value.push(strategy)
}

const updateStrategy = (strategy, index) => {
  console.log('updateStrategy')
  tableData.value[index] = strategy
}

const handleDelete = (index) => {
  tableData.value.splice(index, 1)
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