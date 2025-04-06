<template>
  <div class="strategy">
    <div class="small-show">
      <el-card shadow="never" class="table-search">
        <el-button @click="openForm('create')" :icon="CirclePlus">
          <span>
            {{ i18n('ClickMeToCreateNewOne') }}
          </span>
        </el-button>
      </el-card>

      <el-card shadow="never">
        <el-table :data="tableData" :empty-text="i18n('NoData')" header-align="center" align="center" stripe>
          <el-table-column min-width="180" prop="name" :label="i18n('StrategyName')" header-align="center" align="center" />
          <el-table-column width="80" prop="enable" :label="i18n('Enable')" header-align="center" align="center">
            <template #default="scope">
              <el-switch v-model="scope.row.enable" active-color="#13ce66" size="small" />
            </template>
          </el-table-column>
          <el-table-column width="120" :label="i18n('Operation')" header-align="center" align="center">
            <template #default="scope">
              <el-tooltip content="Edit" placement="top-end">
                <el-button size="small" circle :icon="Edit" @click="openForm('update', scope.row, scope.$index)" />
              </el-tooltip>
              <el-tooltip effect="dark" content="Delete" placement="top-end">
                <el-button size="small" circle type="danger" :icon="Delete" @click="handleDelete(scope.$index)" />
              </el-tooltip>

            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>

    <div class="large-show">
      <el-card shadow="never" class="table-search">
        <el-input style="width: 240px" :placeholder="i18n('PleaseEnter')" :suffix-icon="Search" />
        <el-button color="#c2edce" @click="openForm('create')" :icon="CirclePlus">
          <span>
            {{ i18n('Create') }}
          </span>
        </el-button>
      </el-card>

      <el-card shadow="never">
        <el-table :data="tableData" :empty-text="i18n('NoData')" stripe>
          <el-table-column min-width="200" max-width="300" prop="name" :label="i18n('StrategyName')" header-align="center"
            align="center" />
          <el-table-column width="80" prop="enable" :label="i18n('Enable')" header-align="center" align="center">
            <template #default="scope">
              <el-switch v-model="scope.row.enable" active-color="#13ce66" size="small" />
            </template>
          </el-table-column>
          <el-table-column min-width="380" prop="desc" header-align="center" align="center"
            :label="i18n('Description')" />
          <el-table-column width="180" prop="createTime" header-align="center" align="center"
            :label="i18n('Create') + i18n('EnBlank') + i18n('Time')" />
          <el-table-column width="220" :label="i18n('Operation')" header-align="center" align="center">
            <template #default="scope">
              <el-button :icon="Edit" size="small" round @click="openForm('update', scope.row, scope.$index)">
                {{ i18n('Edit') }}
              </el-button>
              <el-button :icon="Delete" size="small" round type="danger" @click="handleDelete(scope.$index)">
                {{ i18n('Delete') }}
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
import { ref, toRaw } from 'vue'
import * as StrategyStorage from '@/popup/storage/StrategyStorage'
import { isNull } from "@/utils/ObjUtils";
import { i18n } from '@/i18n/index.js'

const drawerRef = ref({})
const tableData = ref([])

StrategyStorage.getItem((strategies) => {
  if (isNull(strategies)) {
    tableData.value = []
  } else {
    tableData.value = JSON.parse(JSON.stringify(strategies))
  }
})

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
  strategy['enable'] = true
  strategy['createTime'] = new Date().toLocaleString()
  tableData.value.push(strategy)
  StrategyStorage.setItem(toRaw(tableData.value))
}

const updateStrategy = (strategy, index) => {
  tableData.value[index] = strategy
  StrategyStorage.setItem(toRaw(tableData.value))
}

const handleDelete = (index) => {
  tableData.value.splice(index, 1)
  console.log('handleDelete', toRaw(tableData.value))
  StrategyStorage.setItem(toRaw(tableData.value))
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